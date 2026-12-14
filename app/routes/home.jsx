import { isRouteErrorResponse, useRouteError } from "react-router";

import Home from "../pages/home/Home";

import Maintenance from '../pages/maintenance/Maintenance.jsx';

import {
  getWebsiteData
} from "../.server/start-up";

export async function loader() {
  try {
    const loaderData = await getWebsiteData();
    console.log(`loaderData: ${loaderData}`);

    if (loaderData) {
      return loaderData;
    }
    throw new Response("No website data", { status: 503 });
  }
  catch (error) {
    throw new Response("Service Unavailable", { status: 503 });
  }
}

export function shouldRevalidate() {
  return false;
}

export default function HomeRoute() {
  return (
    <Home />
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 503) {
    return <Maintenance />;
  }
  return <Maintenance />;
}
