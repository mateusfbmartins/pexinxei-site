/*
 * Ilustração de um cupom fiscal (NFC-e) da seção "Feito pela comunidade", com os preços "saindo" do cupom para a
 * comparação. Mercado, itens, chave e QR Code são inventados.
 */

const items = [
  { code: "001", name: "ARROZ TIPO 1 5KG", qty: "1 UN", unit: "24,90", total: "24,90", chip: "Arroz 5 kg" },
  { code: "002", name: "FEIJAO CARIOCA 1KG", qty: "2 UN", unit: "7,49", total: "14,98", chip: "Feijão 1 kg" },
  { code: "003", name: "CAFE TORRADO 500G", qty: "1 UN", unit: "18,99", total: "18,99", chip: "Café 500 g" },
  { code: "004", name: "LEITE INTEGRAL 1L", qty: "3 UN", unit: "4,79", total: "14,37", chip: "Leite 1 L" },
];

/** QR Code de enfeite: os três quadrados de canto e módulos pseudoaleatórios fixos (sempre o mesmo desenho). */
function qrPath() {
  const size = 25;
  let seed = 7;
  const random = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
  let d = "";
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!inFinder(x, y) && random() > 0.52) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  for (const [fx, fy] of [[0, 0], [size - 7, 0], [0, size - 7]]) {
    d += `M${fx} ${fy}h7v7h-7zM${fx + 1} ${fy + 1}v5h5v-5zM${fx + 2} ${fy + 2}h3v3h-3z`;
  }
  return d;
}

/** Desenho do QR Code de enfeite (grade de 25 x 25), usado aqui e na tela de enviar cupom do celular. */
export const qr = qrPath();

export function Receipt() {
  return (
    <div className="receipt-scene" aria-hidden="true">
      <div className="receipt">
        <div className="receipt-paper">
          <p className="r-center r-strong">MERCADO BOM PREÇO</p>
          <p className="r-center r-small">Rua das Flores, 120 · Centro</p>
          <p className="r-center r-small">Documento Auxiliar da Nota Fiscal de Consumidor Eletrônica</p>
          <hr />
          <p className="r-row r-small r-muted"><span>CÓD DESCRIÇÃO</span><span>VL TOTAL</span></p>
          {items.map((item, i) => (
            <div key={item.code} className="r-item" style={{ animationDelay: `${i * 0.6}s` }}>
              <p className="r-row"><span>{item.code} {item.name}</span><span>{item.total}</span></p>
              <p className="r-small r-muted">{item.qty} x {item.unit}</p>
            </div>
          ))}
          <hr />
          <p className="r-row r-small"><span>Qtd. total de itens</span><span>7</span></p>
          <p className="r-row r-total"><span>VALOR TOTAL R$</span><span>73,24</span></p>
          <p className="r-row r-small"><span>Cartão de débito</span><span>73,24</span></p>
          <hr />
          <p className="r-center r-small">Consulte pela chave de acesso no site da Sefaz</p>
          <p className="r-center r-key">3526 1200 0000 0000 0000 6500 1000 0123 4510 0000 0000</p>
          <div className="r-qr">
            <svg viewBox="-2 -2 29 29" shapeRendering="crispEdges"><path d={qr} fillRule="evenodd" /></svg>
            <span className="r-scan" />
          </div>
          <p className="r-center r-small">NFC-e nº 001234 · Série 001 · 16/12/2026 18:42</p>
        </div>
      </div>
      <ul className="receipt-chips">
        {items.map((item, i) => (
          <li key={item.code} style={{ animationDelay: `${i * 0.6}s` }}>
            <span className="chip-check">✓</span>
            <span><strong>{item.chip}</strong> R$ {item.unit}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
