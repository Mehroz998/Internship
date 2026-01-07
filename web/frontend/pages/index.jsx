import {
  Card,
  Page,
  Layout,
  TextContainer,
  Image,
  Stack,
  Link,
  Text,
} from "@shopify/polaris";
import { TitleBar, useAppBridge } from "@shopify/app-bridge-react";
import { useTranslation, Trans } from "react-i18next";

import { trophyImage } from "../assets";

import { ProductsCard } from "../components";
import { useAuthenticatedFetch } from "../hooks";
import { useEffect } from "react";

export default function HomePage() {
  const { t } = useTranslation();
  const app = useAppBridge();
  const fetch = useAuthenticatedFetch();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/test");
        const data = await response.json();
        console.log("Data : ", data);
      } catch (e) {
        console.log("Error : ", e);
      }
    };

    fetchData();
  }, []);
  return (
    <div>
      <h1>Hello World</h1>
    </div>
  );
}
