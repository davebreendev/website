import { isRouteErrorResponse, useLoaderData, useLocation, useNavigate, useRouteError } from "react-router";
import { GalleryModal } from '../components/gallery/GalleryModal';
import { ErrorModal } from '../components/error/ErrorModal';

import {
  getImages
} from "../.server/site-data";

export async function loader({ params }) {
  const topic = params.topic;
  const galleryImages = await getImages(topic);
  if (galleryImages.length > 0) {
    return { topic, galleryImages };
  }
  else {
    throw new Response(`No gallery available for topic ${topic}`, { status: 404 });
  }
}

const getGalleryParent = (location) => {
  const pathURL = location.pathname.split('/').filter(Boolean);
  const galleryIndex = pathURL.indexOf('gallery');
  const source = galleryIndex > 0
    ? pathURL.slice(0, galleryIndex).join("/")
    : pathURL[0] ?? "";

  return source;

}
export default function GalleryRoute() {
  const location = useLocation();

  const source = getGalleryParent(location);

  const navigate = useNavigate();
  const { topic, galleryImages } = useLoaderData();

  function onClose() {
    const historyIndex = window.history.state?.idx;
    if (typeof historyIndex === "number" && historyIndex > 0) {
      navigate(-1, { preventScrollReset: true });
    }
    else {
      navigate(`/${source}#${topic}`, { replace: true });
    }
  }

  return (
    <GalleryModal
      onClose={onClose}
      topic={topic}
      galleryImages={galleryImages} />
  );
}

export function ErrorBoundary() {
  const location = useLocation();
  const error = useRouteError();
  const navigate = useNavigate();

  const source = getGalleryParent(location);

  function onClose() {
    const historyIndex = window.history.state?.idx;
    if (typeof historyIndex === "number" && historyIndex > 0) {
      navigate(-1, { preventScrollReset: true });
    }
    else {
      navigate(`/${source}`, { replace: true });
    }
  }
  let errorPanel;
  if (isRouteErrorResponse(error)) {
    errorPanel = (
      <>
        <h1>{error.data}</h1>
      </>
    )
  }
  else if (error instanceof Error) {
    errorPanel = (
      <>
        <h1>Error: {error.name}</h1>
        <h1>Message: {error.message}</h1>
      </>
    )
  }
  else {
    errorPanel = (
      <h1>Unknown Error</h1>
    )
  }

  return (
    <ErrorModal
      onClose={onClose}
      errorPanel={errorPanel} />
  )
}
