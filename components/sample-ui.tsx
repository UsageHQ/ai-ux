"use client";

import { ImageZoom } from 'fumadocs-ui/components/image-zoom';
import Link from "next/link";
import React from "react";
import { ArrowUpRight } from "./icons";

interface SampleUIProps {
  appName?: string;
  src: string;
  desc: string;
  productUrl: string;
}

export const SampleUI = ({
  src,
  desc,
  productUrl,
  appName = "App",
}: SampleUIProps) => {
  return (
    <div className="w-full mx-auto">
      <div className="w-full aspect-video relative rounded-2xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 overflow-hidden transition-transform hover:shadow-md ease-in-out dark:shadow-neutral-800">
        <ImageZoom 
          src={src} 
          alt={desc}
          className="object-contain w-full h-full rounded-2xl"
        />
      </div>
      
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between">
          <p className="font-medium text-lg">{appName}</p>
          <Link
            href={productUrl}
            className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Site
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">{desc}</p>
      </div>
    </div>
  );
};

