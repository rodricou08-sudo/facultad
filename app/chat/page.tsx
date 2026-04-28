"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

interface Mensaje {
  role: "user" | "assistant";
  content: string;
}

const MENSAJE_INICIAL: Mensaje = {
  role: "assistant",
  content:
    "¡Hola! Soy el asesor virtual de Modelo Equipamientos. Estoy acá para ayudarte a diseñar tu oficina ideal.\n\nPara empezar, contame: ¿qué tipo de espacio querés amueblar? Puede ser una oficina corporativa, un home office, un consultorio profesional, una sala de reuniones, una recepción, u otro espacio que tengas en mente.",
};

export default function ChatPage() {
  const [mensajes, setMensajes] = useState<Mensaje[]>([MENSAJE_INICIAL]);
  const [input, setInput] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll al último mensaje
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [mensajes, cargando]);

  // Auto-resize del textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        160
      )}px`;
    }
  }, [input]);

  async function enviarMensaje(e?: FormEvent) {
    e?.preventDefault();
    const texto = input.trim();
    if (!texto || cargando) return;

    const nuevosMensajes: Mensaje[] = [
      ...mensajes,
      { role: "user", content: texto },
    ];
    setMensajes(nuevosMensajes);
    setInput("");
    setCargando(true);
    setError(null);

    // Mensaje placeholder del asistente para ir agregando los chunks
    setMensajes((prev) => [...prev, { role: "assistant", content: "" }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nuevosMensajes }),
      });

      if (!response.ok || !response.body) {
        throw new Error(
          `Error del servidor (${response.status}). Por favor reintentá en unos segundos.`
        );
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let acumulado = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        acumulado += chunk;

        setMensajes((prev) => {
          const actualizado = [...prev];
          actualizado[actualizado.length - 1] = {
            role: "assistant",
            content: acumulado,
          };
          return actualizado;
        });
      }
    } catch (err) {
      const mensaje =
        err instanceof Error
          ? err.message
          : "Ocurrió un problema al contactar al asistente. Reintentá en unos segundos.";
      setError(mensaje);
      // Quitar el placeholder vacío
      setMensajes((prev) => {
        const ultimo = prev[prev.length - 1];
        if (ultimo?.role === "assistant" && ultimo.content === "") {
          return prev.slice(0, -1);
        }
        return prev;
      });
    } finally {
      setCargando(false);
    }
  }

  function manejarTecla(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      enviarMensaje();
    }
  }

  return (
    <main className="h-screen flex flex-col bg-navy-50">
      {/* Header */}
      <header className="bg-white border-b border-navy-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 hover:opacity-80 transition"
          >
            <div className="w-9 h-9 rounded-md bg-navy-800 flex items-center justify-center">
              <span className="text-gold-500 font-bold text-lg">M</span>
            </div>
            <div className="leading-tight">
              <p className="font-semibold text-navy-900 text-sm">
                Modelo Equipamientos
              </p>
              <p className="text-xs text-navy-500">Asesor virtual</p>
            </div>
          </Link>
          <div className="flex items-center gap-2 text-xs text-navy-500">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            En línea
          </div>
        </div>
      </header>

      {/* Mensajes */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto chat-scroll"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-4">
          {mensajes.map((m, idx) => (
            <Burbuja key={idx} mensaje={m} />
          ))}

          {cargando &&
            mensajes[mensajes.length - 1]?.content === "" && (
              <div className="flex gap-3">
                <AvatarBot />
                <div className="bg-white border border-navy-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                  <div className="flex items-center gap-1">
                    <span className="typing-dot w-2 h-2 rounded-full bg-navy-400" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-navy-400" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-navy-400" />
                  </div>
                </div>
              </div>
            )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-3 text-sm">
              <p className="font-medium">No pudimos procesar tu mensaje</p>
              <p className="mt-1 text-red-700">{error}</p>
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="bg-white border-t border-navy-100">
        <form
          onSubmit={enviarMensaje}
          className="max-w-4xl mx-auto px-4 sm:px-6 py-4"
        >
          <div className="flex items-end gap-3 bg-navy-50 rounded-2xl border border-navy-200 focus-within:border-gold-400 focus-within:ring-2 focus-within:ring-gold-100 transition px-4 py-2">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={manejarTecla}
              placeholder="Escribí tu consulta..."
              rows={1}
              disabled={cargando}
              className="flex-1 bg-transparent outline-none resize-none py-2 text-navy-900 placeholder:text-navy-400 disabled:opacity-50 max-h-40"
            />
            <button
              type="submit"
              disabled={!input.trim() || cargando}
              className="shrink-0 w-10 h-10 rounded-full bg-navy-800 text-white flex items-center justify-center hover:bg-navy-900 disabled:bg-navy-300 disabled:cursor-not-allowed transition"
              aria-label="Enviar mensaje"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 12h14m0 0l-6-6m6 6l-6 6"
                />
              </svg>
            </button>
          </div>
          <p className="mt-2 text-xs text-navy-400 text-center">
            Presioná Enter para enviar · Shift + Enter para salto de línea
          </p>
        </form>
      </div>
    </main>
  );
}

function Burbuja({ mensaje }: { mensaje: Mensaje }) {
  if (!mensaje.content && mensaje.role === "assistant") return null;

  if (mensaje.role === "user") {
    return (
      <div className="flex gap-3 justify-end">
        <div className="bg-navy-800 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%] shadow-sm">
          <p className="text-sm whitespace-pre-wrap leading-relaxed">
            {mensaje.content}
          </p>
        </div>
        <div className="shrink-0 w-9 h-9 rounded-full bg-navy-200 flex items-center justify-center text-navy-700 font-medium text-sm">
          Yo
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      <AvatarBot />
      <div className="bg-white border border-navy-100 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%] shadow-sm">
        <p className="text-sm text-navy-800 whitespace-pre-wrap leading-relaxed">
          {mensaje.content}
        </p>
      </div>
    </div>
  );
}

function AvatarBot() {
  return (
    <div className="shrink-0 w-9 h-9 rounded-full bg-navy-800 flex items-center justify-center">
      <span className="text-gold-500 font-bold text-sm">M</span>
    </div>
  );
}
