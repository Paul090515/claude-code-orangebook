def can_book(taken, seats):
    """已占和申请人数均为整数。每场 12 席。"""
    if taken < 0 or seats < 0:
        return False
    return taken + seats < 12
