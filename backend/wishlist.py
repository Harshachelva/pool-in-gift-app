from flask import Blueprint, jsonify, request
from sqlalchemy.orm import sessionmaker
from models import WishlistItem
from models import Base, User

# Create a Blueprint for the wishlist
wishlist_bp = Blueprint('wishlist', __name__)

# Database session
def get_session():
    from app import Session  # Import Session from app.py
    return Session()

# Get all wishlist items for a user
@wishlist_bp.route('', methods=['GET'])
def get_wishlist():
    user_id = request.args.get('user_id')  # Assume user_id is passed as a query parameter
    session = get_session()
    items = session.query(WishlistItem).filter(WishlistItem.user_id == user_id).all()
    session.close()
    return jsonify([{"id": item.id, "name": item.name, "price": item.price, "link": item.link, "description": item.description, "image_url": item.image_url} for item in items])

# Add a new wishlist item
@app.route('/wishlist', methods=['POST'])
def add_wishlist_item():
    data = request.json
    new_item = WishlistItem(
        user_id=data['user_id'],
        name=data['name'],
        price=data['price'],
        link=data.get('link'),
        description=data.get('description'),
        image_url=data.get('image_url')
    )
    session = Session()
    session.add(new_item)
    session.commit()
    session.close()
    return jsonify({"id": new_item.id, "name": new_item.name, "price": new_item.price}), 201

# Delete a wishlist item
@app.route('/wishlist/<int:item_id>', methods=['DELETE'])
def delete_wishlist_item(item_id):
    session = Session()
    item = session.query(WishlistItem).filter(WishlistItem.id == item_id).first()
    if item:
        session.delete(item)
        session.commit()
        session.close()
        return jsonify({"message": "Item deleted successfully"}), 200
    session.close()
    return jsonify({"message": "Item not found"}), 404
