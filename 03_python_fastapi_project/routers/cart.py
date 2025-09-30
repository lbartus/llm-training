from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select, update, delete
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError
from database import get_db
from models.user_product import Product
from models.cart import CartItem
from schemas import CartItemRequest, CartItemResponse, CartResponse, ProductResponse

router = APIRouter()

@router.get("/cart", response_model=CartResponse)
async def get_cart(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(CartItem))
    items = result.scalars().all()
    cart_items = []
    total = 0.0
    for item in items:
        product = await db.get(Product, item.product_id)
        if product:
            cart_items.append(CartItemResponse(
                id=item.id,
                product_id=item.product_id,
                quantity=item.quantity,
                product=ProductResponse(
                    id=product.id,
                    name=product.name,
                    price=product.price,
                    description=product.description,
                    stock=product.stock,
                )
            ))
            total += product.price * item.quantity
    return CartResponse(items=cart_items, total=total)

@router.post("/cart/add", response_model=CartResponse)
async def add_to_cart(req: CartItemRequest, db: AsyncSession = Depends(get_db)):
    product = await db.get(Product, req.product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    if product.stock < req.quantity:
        raise HTTPException(status_code=409, detail="Not enough stock")
    result = await db.execute(select(CartItem).filter(CartItem.product_id == req.product_id))
    cart_item = result.scalars().first()
    if cart_item:
        cart_item.quantity += req.quantity
    else:
        cart_item = CartItem(product_id=req.product_id, quantity=req.quantity)
        db.add(cart_item)
    product.stock -= req.quantity
    try:
        await db.commit()
    except IntegrityError:
        await db.rollback()
        raise HTTPException(status_code=409, detail="Concurrent update error")
    return await get_cart(db)

@router.post("/cart/remove", response_model=CartResponse)
async def remove_from_cart(req: CartItemRequest, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(CartItem).filter(CartItem.product_id == req.product_id))
    cart_item = result.scalars().first()
    if not cart_item:
        raise HTTPException(status_code=404, detail="Cart item not found")
    if cart_item.quantity < req.quantity:
        raise HTTPException(status_code=409, detail="Not enough quantity in cart")
    product = await db.get(Product, req.product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    cart_item.quantity -= req.quantity
    product.stock += req.quantity
    if cart_item.quantity == 0:
        await db.delete(cart_item)
    try:
        await db.commit()
    except IntegrityError:
        await db.rollback()
        raise HTTPException(status_code=409, detail="Concurrent update error")
    return await get_cart(db)
