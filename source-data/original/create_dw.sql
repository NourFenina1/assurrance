CREATE TABLE DimDate(
  DateKey INT PRIMARY KEY,
  DateValue DATE,
  Jour INT,
  Mois INT,
  Trimestre INT,
  Annee INT,
  NomMois VARCHAR(20),
  NomJour VARCHAR(20),
  Semaine INT,
  EstWeekend BIT
);

CREATE TABLE DimAgence(
  AgenceKey INT PRIMARY KEY,
  NomAgence VARCHAR(100),
  Ville VARCHAR(100),
  Gouvernorat VARCHAR(50),
  DateOuverture DATE,
  NombreEmployes INT,
  Responsable VARCHAR(100),
  ScorePerformance DECIMAL(5,1)
);

CREATE TABLE DimProduit(
  ProduitKey INT PRIMARY KEY,
  Produit VARCHAR(100),
  Famille VARCHAR(50),
  PrimeBaseAnnuelle DECIMAL(12,2),
  IndiceRisque DECIMAL(4,2),
  MargeCible DECIMAL(4,2)
);

CREATE TABLE DimTypeSinistre(
  TypeSinistreKey INT PRIMARY KEY,
  TypeSinistre VARCHAR(100),
  Categorie VARCHAR(50)
);

CREATE TABLE DimModePaiement(
  ModePaiementKey INT PRIMARY KEY,
  ModePaiement VARCHAR(50),
  Canal VARCHAR(50)
);

CREATE TABLE DimCanalVente(
    CanalVenteKey INT PRIMARY KEY,
    CanalVente VARCHAR(50),
    TypeCanal VARCHAR(50)
);

CREATE TABLE DimStatutContrat(
    StatutContratKey INT PRIMARY KEY,
    StatutContrat VARCHAR(20),
    EstActif BIT
);

CREATE TABLE DimStatutPaiement(
    StatutPaiementKey INT PRIMARY KEY,
    StatutPaiement VARCHAR(20),
    EstEnRetard BIT
);

CREATE TABLE DimStatutSinistre(
    StatutSinistreKey INT PRIMARY KEY,
    StatutSinistre VARCHAR(20),
    EstAccepte BIT
);

CREATE TABLE DimStatutRenouvellement(
    StatutRenouvellementKey INT PRIMARY KEY,
    StatutRenouvellement VARCHAR(10),
    EstRenouvele BIT
);

CREATE TABLE DimClient(
  ClientKey INT PRIMARY KEY,
  CodeClient VARCHAR(20),
  Nom VARCHAR(100),
  Prenom VARCHAR(100),
  Sexe CHAR(1),
  DateNaissance DATE,
  Age INT,
  Profession VARCHAR(100),
  EtatCivil VARCHAR(30),
  Ville VARCHAR(100),
  Gouvernorat VARCHAR(50),
  Telephone VARCHAR(20),
  Email VARCHAR(120),
  DateInscription DATE,
  StatutClient VARCHAR(20),
  ScoreFidelite INT
);

CREATE TABLE DimAgent(
  AgentKey INT PRIMARY KEY,
  Nom VARCHAR(100),
  Prenom VARCHAR(100),
  Sexe CHAR(1),
  DateEmbauche DATE,
  AgenceKey INT,
  Agence VARCHAR(100),
  Gouvernorat VARCHAR(50),
  Salaire INT,
  Commission DECIMAL(5,3),
  ObjectifMensuel INT,
  Titre VARCHAR(80),
  StatutAgent VARCHAR(20)
);

CREATE TABLE FactContrats(
  ContratKey INT PRIMARY KEY,
  ClientKey INT,
  AgenceKey INT,
  ProduitKey INT,
  AgentKey INT,
  DateSouscription DATE,
  DateEcheance DATE,
  PrimeAnnuelle DECIMAL(12,2),
  PrimeMensuelle DECIMAL(12,2),
    StatutContratKey INT,
    CanalVenteKey INT
);

CREATE TABLE FactPaiements(
  PaiementKey INT PRIMARY KEY,
  ContratKey INT,
  ClientKey INT,
  DateKey INT,
  DatePaiement DATE,
  Montant DECIMAL(12,2),
  ModePaiementKey INT,
  RetardPaiement INT,
    StatutPaiementKey INT
);

CREATE TABLE FactSinistres(
  SinistreKey INT PRIMARY KEY,
  ContratKey INT,
  ClientKey INT,
  AgenceKey INT,
  ProduitKey INT,
  DateDeclaration DATE,
  DateCloture DATE,
  TypeSinistreKey INT,
  MontantDemande DECIMAL(12,2),
  MontantRembourse DECIMAL(12,2),
    StatutSinistreKey INT,
    FraudeFlag BIT
);

CREATE TABLE FactRenouvellement(
  RenouvellementKey INT PRIMARY KEY,
  ContratKey INT,
  DateRenouvellement DATE,
    StatutRenouvellementKey INT,
  PrimeNouvelle DECIMAL(12,2),
  AnciennePrime DECIMAL(12,2),
  EcartPrime DECIMAL(12,2),
  DateProchaineEcheance DATE
);
