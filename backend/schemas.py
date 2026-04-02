from extensions import ma
from models import Expense

class ExpenseSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Expense

expense_schema = ExpenseSchema()
expenses_schema = ExpenseSchema(many=True)