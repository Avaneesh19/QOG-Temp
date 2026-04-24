// "use client";

// import { useState } from "react";
// import Home from "@/components/Home";
// import Workspace from "@/components/Workspace";

// export default function Page() {
//   const [page, setPage] = useState("home");

//   if (page === "workspace") return <Workspace setPage={setPage} />;
//   return <Home setPage={setPage} />;
// }

"use client";

import { useState } from "react";
import Home from "@/components/Home";
import Workspace from "@/components/Workspace";
import Landing from "@/components/Landing";

export default function Page() {
  const [page, setPage] = useState("landing");

  if (page === "landing") {
    return <Landing onEnterHome={() => setPage("home")} />;
  }

  if (page === "workspace") {
    return <Workspace setPage={setPage} />;
  }

  return <Home setPage={setPage} />;
}