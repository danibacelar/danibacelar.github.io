"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { concluirLoginOAuth } from "../../lib/auth";

export default function GoogleCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    concluirLoginOAuth().then((resultado) => {
      router.replace(resultado.ok ? "/pais" : "/login");
    });
  }, [router]);

  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <p>Entrando...</p>
    </div>
  );
}
