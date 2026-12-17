const publicPhone = process.env.NEXT_PUBLIC_TELEFONE?.replace(/\D/g, "");
const defaultMessage = "Olá, Code12! Gostaria de um orçamento para o site do meu negócio.";

export function salesContact(plan?: string) {
  const phone = publicPhone || "5562985695187";
  const message = plan ? `Olá, Code12! Tenho interesse no plano ${plan}.` : defaultMessage;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
