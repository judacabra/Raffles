import { useEffect, useState, } from "react";

import { Language } from "../../store/slices/uiSlice";

import { useAppSelector } from "../../store/hooks";

import { CompanyRow } from "../../interfaces/company.interfaces";

import { GetCompanyByIdOrName } from "../../api/companiesAPI";

import LandingPage from "./LandignPage";
import CompanyLandingPage from "./CompanyLandingPage";

const HomePage = () => {
  const cName: string = location.hostname.split(".")[0];

  const [companyFounded, setCompanyFounded] = useState<boolean>(false);
  const [company, setCompany] = useState<CompanyRow | null>(null);

  const validatedURL = (): void => {
    if (location.hostname.split(".")[0] == "rifaspro") {
      setCompany(null);
      return;
    }

    fetchCompany();
  };

  const fetchCompany = async (): Promise<void> => {
    try {
      const data: any = await GetCompanyByIdOrName({ name: cName });
      if (data) setCompany(data);
    } catch (err: any) {
      console.error(`Error al obtener la información de la empresa ${cName}: `, err);
    } finally {
      setCompanyFounded(true);
    }
  };

  useEffect(() => {
    if (!companyFounded) validatedURL();
  }, [companyFounded]);

  if (company) return <CompanyLandingPage company={company} />;
  
  return <LandingPage />;
};

export default HomePage;
