'use client';

import React, { useEffect, useState } from "react";
import { RWebShare } from "react-web-share";
import { IoShareSocialOutline, IoClose } from "react-icons/io5";
import {
  FacebookShareButton, FacebookIcon,
  PinterestShareButton, PinterestIcon,
  RedditShareButton, RedditIcon,
  WhatsappShareButton, WhatsappIcon,
  LinkedinShareButton, LinkedinIcon,
} from 'next-share';

interface ShareProp {
  title: string;
  url?: string;
  size?: number;
}

const ShareButton: React.FC<ShareProp> = ({ title, size = 32 }) => {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setUrl(window.location.href);
    }
  }, []);

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)}>
        {open ? <IoClose size={size} /> : <IoShareSocialOutline size={size} />}
      </button>

      {open && (
        <div className="absolute z-10 bg-white shadow-md p-2 rounded flex gap-2 mt-2">
          <FacebookShareButton url={url}>
            <FacebookIcon size={size} round />
          </FacebookShareButton>

          <PinterestShareButton url={url} media="" >
            <PinterestIcon size={size} round />
          </PinterestShareButton>

          <RedditShareButton url={url}>
            <RedditIcon size={size} round />
          </RedditShareButton>

          <WhatsappShareButton url={url} title={title + " | Herbs Magic"} separator=": ">
            <WhatsappIcon size={size} round />
          </WhatsappShareButton>

          <LinkedinShareButton url={url}>
            <LinkedinIcon size={size} round />
          </LinkedinShareButton>
        </div>
      )}

      {/* Optional: Native Web Share button for supported devices */}
      <div className="mt-2">
        <RWebShare
          data={{
            title: "Herbs Magic",
            text: title,
            url: url,
          }}
        >
          <button className="mt-2 text-sm underline text-blue-500">Native Share</button>
        </RWebShare>
      </div>
    </div>
  );
};

export default ShareButton;
