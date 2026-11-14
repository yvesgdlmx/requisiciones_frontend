import React from "react";
import {
  formatearStatusRequisicion,
  normalizarStatusRequisicion,
} from "../helpers/FuncionesHelpers";

const ResumenRequisiciones = ({
  detallesDeStatus,
  agrupacionStatus,
  titulo,
  onClickStatus,
  statusSeleccionado,
}) => {
  const estadosConTotal = [
    ...detallesDeStatus,
    { status: "Total General", color: "bg-[#DBEAFE]", textColor: "text-[#1E40AF]" },
  ];

  const totalGeneral = Object.values(agrupacionStatus).reduce((a, b) => a + b, 0);

  return (
    <div className="mb-6 hidden lg:block">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#334155]">{titulo}</h2>
          <p className="text-sm text-[#64748B]">Filtra por status desde el resumen.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px rounded-lg border border-[#E2E8F0] bg-[#E2E8F0] xl:grid-cols-7">
        {estadosConTotal.map((item) => {
          const isTotal = item.status === "Total General";
          const statusKey = normalizarStatusRequisicion(item.status);
          const isActivo = isTotal ? !statusSeleccionado : statusSeleccionado === statusKey;
          const total = isTotal ? totalGeneral : agrupacionStatus[statusKey] || 0;
          const statusLabel = isTotal ? "Total" : formatearStatusRequisicion(item.status);

          return (
            <button
              type="button"
              key={item.status}
              className={`group relative bg-white px-4 py-4 text-left transition hover:bg-[#F8FAFC] ${isTotal ? "col-span-2" : ""} ${
                isActivo ? "shadow-inner ring-2 ring-inset ring-[#2563EB]" : ""
              }`}
              onClick={() => onClickStatus && onClickStatus(isTotal ? item.status : statusKey)}
            >
              <div className="flex items-center gap-3">
                <span className={`h-3 w-3 shrink-0 rounded-full ${item.color}`} />
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                    {statusLabel}
                  </p>
                  <p className={`mt-1 text-2xl font-semibold ${item.textColor}`}>
                    {total}
                  </p>
                </div>
              </div>

              {!isTotal && (
                <span className="pointer-events-none absolute left-4 top-[calc(100%+8px)] z-30 hidden w-max max-w-[260px] rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold leading-snug text-[#334155] shadow-lg group-hover:block group-focus:block">
                  {statusLabel}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ResumenRequisiciones;
