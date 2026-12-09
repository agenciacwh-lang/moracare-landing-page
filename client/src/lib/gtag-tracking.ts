/**
 * Centralizado de rastreamento Google Ads e Facebook Pixel
 * Evita duplicação e garante timing correto de conversões
 */

/**
 * Conversões otimizadas do Google Ads: entrega o e-mail e o telefone do lead
 * para o Google cruzar com quem clicou no anúncio. Precisa rodar ANTES da conversão.
 */
export function setEnhancedConversionData({ email, telefone }: { email?: string; telefone?: string }) {
  if (typeof window === "undefined" || typeof (window as any).gtag !== "function") return;
  const userData: Record<string, string> = {};
  if (email) userData.email = email.trim().toLowerCase();
  if (telefone) {
    let digits = telefone.replace(/\D/g, "");
    if (digits.length >= 10 && !digits.startsWith("55")) digits = "55" + digits;
    if (digits.length >= 12) userData.phone_number = "+" + digits;
  }
  if (Object.keys(userData).length > 0) {
    (window as any).gtag("set", "user_data", userData);
  }
}

/**
 * Dispara evento de conversão de lead (apenas após sucesso do formulário)
 * Send_to: YmFPCPGN5c8cEM2sxZxE (Conversão - Mora Star)
 */
export function trackLeadConversion() {
  if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
    (window as any).gtag("event", "conversion", {
      send_to: "AW-18313467469/YmFPCPGN5c8cEM2sxZxE",
      value: 1.0,
      currency: "BRL",
    });
  }
}

/**
 * Dispara evento de clique no WhatsApp (não é conversão, apenas rastreamento)
 * Send_to: 2IpECI_i5s8cEM2sxZxE (Clique WhatsApp)
 */
export function trackWhatsAppClick() {
  if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
    (window as any).gtag("event", "conversion", {
      send_to: "AW-18313467469/2IpECI_i5s8cEM2sxZxE",
    });
  }
}

/**
 * Dispara evento de Lead no Facebook Pixel
 */
export function trackFacebookLead() {
  if (typeof window !== "undefined" && (window as any).fbq) {
    (window as any).fbq("track", "Lead");
  }
}

/**
 * Dispara conversão de lead (Google Ads + Facebook Pixel)
 * Use apenas após sucesso comprovado do formulário
 */
export function trackLeadSuccess(lead?: { email?: string; telefone?: string }) {
  if (lead) setEnhancedConversionData(lead);
  trackLeadConversion();
  trackFacebookLead();
}
