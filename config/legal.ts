type LegalConfig = {
  company: {
    legalName: string;
    legalForm: string;
    registeredOffice: string | null;
    shareCapital: string | null;
    siren: string | null;
    siret: string | null;
    rcs: string | null;
    rne: string | null;
    vatNumber: string | null;
    publicationDirector: string | null;
  };
  hosting: {
    name: string | null;
    address: string | null;
    phone: string | null;
    website: string | null;
  };
  professionalActivity: {
    title: string;
    qualification: string | null;
    qualificationCountry: string | null;
    competentAuthority: string | null;
    authorityAddress: string | null;
  };
  mediation: {
    name: string | null;
    address: string | null;
    website: string | null;
  };
};

export const legalConfig: LegalConfig = {
  company: {
    legalName: "Beauty Cut et Braids",
    legalForm: "SAS",
    registeredOffice: null,
    shareCapital: null,
    siren: null,
    siret: null,
    rcs: null,
    rne: null,
    vatNumber: null,
    publicationDirector: null,
  },
  hosting: {
    name: null,
    address: null,
    phone: null,
    website: null,
  },
  professionalActivity: {
    title: "Coiffure en salon",
    qualification: null,
    qualificationCountry: null,
    competentAuthority: null,
    authorityAddress: null,
  },
  mediation: {
    name: null,
    address: null,
    website: null,
  },
};
