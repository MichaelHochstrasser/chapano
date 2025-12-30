from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from models import ChaletBuchung
from schemas import BuchungBase
from typing import List
from datetime import date

app = FastAPI(title="Chalet Buchungen")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def fix_zero_dates_and_times(obj):
    # Datum
    date_fields = ['VerDatOut', 'VerDatInn', 'ZalDatInn']
    for field in date_fields:
        val = getattr(obj, field)
        if val == '0000-00-00' or val is None:
            setattr(obj, field, None)
    # Zeit
    time_fields = ['BegZei', 'EndZei']
    for field in time_fields:
        val = getattr(obj, field)
        if val == '00:00:00' or val is None:
            setattr(obj, field, None)
    return obj


@app.get("/buchungen", response_model=List[BuchungBase])
def get_buchungen(db: Session = Depends(get_db)):
    buchungen = db.query(ChaletBuchung).all()
    buchungen = [fix_zero_dates_and_times(b) for b in buchungen]
    return buchungen


@app.post("/buchungen/{id}/confirm")
def confirm_buchung(id: int, db: Session = Depends(get_db)):
    b = db.get(ChaletBuchung, id)
    if not b:
        raise HTTPException(404)
    b.Sta = 0
    db.commit()
    return {"status": "ok"}


@app.post("/buchungen/{id}/vertrag_out")
def vertrag_out(id: int, db: Session = Depends(get_db)):
    b = db.get(ChaletBuchung, id)
    b.VerDatOut = date.today()
    db.commit()
    return {"status": "ok"}


@app.post("/buchungen/{id}/vertrag_in")
def vertrag_in(id: int, db: Session = Depends(get_db)):
    b = db.get(ChaletBuchung, id)
    b.VerDatInn = date.today()
    db.commit()
    return {"status": "ok"}


@app.post("/buchungen/{id}/bezahlt")
def bezahlt(id: int, db: Session = Depends(get_db)):
    b = db.get(ChaletBuchung, id)
    b.ZalDatInn = date.today()
    db.commit()
    return {"status": "ok"}
