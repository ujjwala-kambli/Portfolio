"use client";
import { useState } from "react";
export default function ProjectImage({ src, title }) {
  const [ok, setOk] = useState(true);
  if (!ok) return (<div className="ph"><span>{title.split(" ").map((w) => w[0]).join("").slice(0, 3)}</span><small>Add screenshot:<br />{src}</small></div>);
  return <img src={src} alt={`${title} screenshot`} onError={() => setOk(false)} />;
}
