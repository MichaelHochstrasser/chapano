from pydantic import BaseModel
from datetime import date, time, datetime
from typing import Optional

class BuchungBase(BaseModel):
    ID: int
    Vor: str
    Nam: str
    BegDat: date
    BegZei: Optional[time]        # jetzt None erlaubt
    EndDat: date
    EndZei: Optional[time]        # jetzt None erlaubt
    Sta: int
    VerDatOut: Optional[date]
    VerDatInn: Optional[date]
    ZalDatInn: Optional[date]

    class Config:
        orm_mode = True
