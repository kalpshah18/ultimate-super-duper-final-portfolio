"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import { mountPixelName } from "@/lib/pixel-name";
import portrait from "@/public/images/portrait.jpg";
import { Arrow } from "./Arrow";
import s from "./Hero.module.css";

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const name = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!hero.current || !name.current || !photo.current || !canvas.current) return;
    return mountPixelName({
      hero: hero.current,
      name: name.current,
      photo: photo.current,
      canvas: canvas.current,
    });
  }, []);

  return (
    <section ref={hero} className={s.hero}>
      <div className={s.copy}>
        <div ref={name} className={s.name} role="img" aria-label={site.name} />
        <div className={s.row}>
          <h1 className={s.title}>{site.role}</h1>
          <Link href="/projects" className={`group button ${s.cta}`}>
            See the projects <Arrow />
          </Link>
        </div>
      </div>
      <div ref={photo} className={s.photo}>
        <Image
          src={portrait}
          alt="Kalp Shah in a dark suit and glasses, against a red wall with white pixel squares"
          fill
          preload
          sizes="(max-width: 1040px) 100vw, 640px"
          className={s.img}
        />
      </div>
      <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
    </section>
  );
}
