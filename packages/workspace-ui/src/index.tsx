export interface CommerceWorkspaceProps {
  organizationName: string;
  outletName?: string;
  apiBaseUrl: string;
  roleLabel?: string;
}

export function CommerceWorkspace({
  organizationName,
  outletName = "Toko Utama",
  apiBaseUrl,
  roleLabel = "Pengelola",
}: CommerceWorkspaceProps) {
  return (
    <section data-tampiloka-module="commerce-workspace">
      <h2>
        {organizationName} — Commerce ({outletName})
      </h2>
      <p>
        Peran: {roleLabel} · API: <code>{apiBaseUrl}</code>
      </p>
    </section>
  );
}
