from flask import Blueprint, request, jsonify
from extensions import db
from models import Expense
from schemas import expense_schema, expenses_schema
from sqlalchemy import func

expense_bp = Blueprint("expenses", __name__)

# CREATE
@expense_bp.route("/expenses", methods=["POST"])
def add_expense():
    data = request.json

    if not data.get("title") or not data.get("amount"):
        return {"error": "Missing required fields"}, 400

    expense = Expense(
        title=data["title"],
        amount=float(data["amount"]),
        category=data.get("category", "general"),
        date=data.get("date", "")
    )

    db.session.add(expense)
    db.session.commit()

    return expense_schema.jsonify(expense), 201


# READ
@expense_bp.route("/expenses", methods=["GET"])
def get_expenses():
    expenses = Expense.query.all()
    return expenses_schema.jsonify(expenses)


# DELETE
@expense_bp.route("/expenses/<int:id>", methods=["DELETE"])
def delete_expense(id):
    expense = Expense.query.get_or_404(id)

    db.session.delete(expense)
    db.session.commit()

    return {"message": "Deleted successfully"}


# MONTHLY SUMMARY
@expense_bp.route("/expenses/summary", methods=["GET"])
def summary():
    result = db.session.query(
        Expense.date,
        func.sum(Expense.amount)
    ).group_by(Expense.date).all()

    return jsonify([
        {"date": r[0], "total": r[1]} for r in result
    ])