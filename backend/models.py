from sqlalchemy import Column, Integer, Date, Time, DateTime, Text, Double
from database import Base
from datetime import datetime

class ChaletBuchung(Base):
    __tablename__ = "Chalet_Buchung"

    ID = Column(Integer, primary_key=True, index=True)
    InpDat = Column(DateTime, default=datetime.utcnow)

    BegDat = Column(Date)
    BegZei = Column(Time)
    EndDat = Column(Date)
    EndZei = Column(Time)

    Sta = Column(Integer, default=1)

    Vor = Column(Text, nullable=False)
    Nam = Column(Text, nullable=False)
    Mai = Column(Text, nullable=False)

    Bem = Column(Text)
    Mem = Column(Text)

    VerDatOut = Column(Date)
    VerDatInn = Column(Date)

    ZalDatBis = Column(Date)
    ZalDatInn = Column(Date)

    ZalBetBis = Column(Double)
    ZalBetInn = Column(Double)
    ZalBetDif = Column(Double)
