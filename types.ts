export interface LIKP {
  /** Lieferung (VBELN) */
  deliveryNumber: string;

  /** Warenempfänger (KUNNR) */
  goodsRecipient: string;

  /** Auftraggeber (KUNAG) */
  orderingParty: string;

  /** Kundenname (KNA1-NAME1) for KUNNR */
  goodsRecipientName: string;

  /** Kundenname (KNA1-NAME1) for KUNAG */
  orderingPartyName: string;

  /** Gewichtseinheit (GEWEI) */
  weightUnit: string;

  /** Bruttogewicht (BRGEW) */
  grossWeight: number;
}

export interface LTAK {
  /** Lagernummer (LGNUM) */
  warehouseNumber: string;

  /** Transferauftragsnummer (TANUM) */
  transferOrderNumber: string;

  /** Uhrzeit (BZEIT) */
  time: string; // HH:mm:ss

  /** Belegnummer (VBELN) */
  documentNumber: string;

  /** Belegtyp (BETYP) */
  documentType: string;

  /** Bedarfnummer (BENUM) */
  requirementNumber: string;

  /** Anzahl Positionen (NOITM) */
  itemCount: number;

  /** Erstellungsdatum (BDATU) */
  creationDate: string; // YYYY-MM-DD
}

export interface LTAP {
  /** Lagernummer (LGNUM) */
  warehouseNumber: string;

  /** Transferauftragsnummer (TANUM) */
  transferOrderNumber: string;

  /** Positionsnummer (TAPOS) */
  itemPosition: string;

  /** Quittiert (PQUIT) */
  isConfirmed: boolean;

  /** Quittierdatum (QDATU) */
  confirmationDate?: string; // YYYY-MM-DD

  /** Quittierzeit (QZEIT) */
  confirmationTime?: string; // HH:mm:ss

  /** Lagerbereich Quelle (VLBER) */
  sourceStorageSection: string;

  /** Lagertyp Quelle (VLTYP) */
  sourceStorageType: string;

  /** Lagerplatz Quelle (VLPLA) */
  sourceStorageBin: string;

  /** Lagertyp Ziel (NLTYP) */
  destinationStorageType: string;

  /** Lagerbereich Ziel (NLBER) */
  destinationStorageSection: string;

  /** Lagerplatz Ziel (NLPLA) */
  destinationStorageBin: string;

  /** Lieferung (VBELN) */
  deliveryNumber: string;

  /** Materialnummer (MATNR) */
  materialNumber: string;

  /** Charge (CHARG) */
  batchNumber?: string;

  /** Bestandskategorie (BESTQ) */
  stockCategory?: string;

  /** Sonderbestand (SOBKZ) */
  specialStock?: string;

  /** Menge (VSOLM) */
  quantity: number;

  /** Mengeneinheit (ALTME) */
  unit: string;
}

export interface TransferOrder {
  header: LTAK;
  items: LTAP[];
  delivery?: LIKP;
}
