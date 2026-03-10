export interface Migrant {
  id: string;
  firstServiceDate: string;
  referringInstitution?: string;
  title: string;
  gender: string;
  birthDate: string;
  birthCountry: string;
  birthCity: string;
  birthState?: string;
  civilStatus: string;
  motherName: string;
  fatherName?: string;
  spouseName?: string;
  numberOfChildren?: number;
  childrenInfo?: string;
  religion?: string;
  documentType?: string;
  documentNumber?: string;
  education?: string;
  profession?: string;
  entryLocation?: string;
  disembarkationDate?: string;
  lastResidenceCountry?: string;
  documentationStatus?: string;
  politicalSocialCondition?: string;
  peopleTrafficking?: number;
  address: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
    phone?: string;
    email?: string;
  };
}

export const mockMigrants: Migrant[] = [
  {
    id: "74618",
    firstServiceDate: "3/3/2026 15:48",
    title: "ZOLA CALEMBA SIMAO",
    gender: "FEMININO",
    birthDate: "26/12/1988",
    birthCountry: "ANGOLA",
    birthCity: "MAQUELA DO ZOMBO",
    birthState: "UF",
    civilStatus: "SOLTEIRO(A)",
    motherName: "LEZA PACIENCIA",
    fatherName: "MAYULO CALEMBA SIMAO",
    numberOfChildren: 0,
    documentType: "RNM",
    documentNumber: "B2066445, CPF 05997661B-56, PASSAPORTE M4526200",
    education: "02 - Alfabetizado",
    profession: "FAXINEIRA",
    lastResidenceCountry: "ANGOLA",
    documentationStatus: "Regular",
    politicalSocialCondition: "RESIDÊNCIA TEMPORÁRIA",
    peopleTrafficking: 0,
    address: {
      street: "RUA MONSENHOR MAXIMIANO LEITE",
      number: "70",
      neighborhood: "CANINDE",
      city: "São Paulo",
      state: "São Paulo",
      zipCode: "03034030",
      phone: "11-9-4223612",
    },
  },
  {
    id: "74617",
    firstServiceDate: "3/3/2026 15:46",
    title: "IMPELIZA TCHILOLA SEVO",
    gender: "FEMININO",
    birthDate: "18/2/2024",
    birthCountry: "ANGOLA",
    birthCity: "LUIZA INGOVI",
    civilStatus: "CASADO(A)",
    motherName: "LUIZA INGOVI",
    numberOfChildren: 1,
    address: {
      street: "",
      number: "",
      neighborhood: "",
      city: "",
      state: "",
      zipCode: "",
    },
  },
  {
    id: "74616",
    firstServiceDate: "3/3/2026 15:08",
    title: "JOÃO LUDIXO NAFTHALIN",
    gender: "MASCULINO",
    birthDate: "28/10/1982",
    birthCountry: "ANGOLA",
    birthCity: "EZABETH BUKAKA",
    civilStatus: "SOLTEIRO(A)",
    motherName: "EZABETH BUKAKA",
    address: {
      street: "",
      number: "",
      neighborhood: "",
      city: "",
      state: "",
      zipCode: "",
    },
  },
  {
    id: "74612",
    firstServiceDate: "3/3/2026 14:59",
    title: "Rosa Maria Navarette",
    gender: "FEMININO",
    birthDate: "14/2/2012",
    birthCountry: "ANGOLA",
    birthCity: "Nazariano Manuel",
    civilStatus: "SOLTEIRO(A)",
    motherName: "Nazariano Manuel",
    address: {
      street: "",
      number: "",
      neighborhood: "",
      city: "",
      state: "",
      zipCode: "",
    },
  },
  {
    id: "74614",
    firstServiceDate: "3/3/2026 14:59",
    title: "RAED KIYHEL FILS",
    gender: "MASCULINO",
    birthDate: "5/11/2004",
    birthCountry: "TUNISIA",
    birthCity: "NABIRA SOUILI",
    civilStatus: "SOLTEIRO(A)",
    motherName: "NABIRA SOUILI",
    address: {
      street: "",
      number: "",
      neighborhood: "",
      city: "",
      state: "",
      zipCode: "",
    },
  },
];
