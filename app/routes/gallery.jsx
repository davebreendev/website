import { useLoaderData, useLocation, useNavigate } from "react-router";

import { GalleryModal } from '../components/gallery/GalleryModal';

import {
  getImages
} from "../.server/site-data";

export async function loader({ params }) {
  const topic = params.topic;
  const galleryImages = await getImages(topic);
  return { topic, galleryImages };
}

export default function Gallery() {

  const location = useLocation();
  const pathURL = location.pathname.split('/').filter(Boolean);
  const galleryIndex = pathURL.indexOf('gallery');
  const source = galleryIndex > 0
    ? pathURL.slice(0, galleryIndex).join("/")
    : pathURL[0] ?? "";

  const navigate = useNavigate();
  const { topic, galleryImages } = useLoaderData();

  function onClose() {
    const historyIndex = window.history.state?.idx;
    if (typeof historyIndex === "number" && historyIndex > 0) {
      navigate(-1, {preventScrollReset: true});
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
