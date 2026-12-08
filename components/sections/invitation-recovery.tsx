type Props = { isRtl: boolean; kind: "vendor" | "carrier"; message: string };

export function InvitationRecovery({ isRtl, kind, message }: Props) {
  const carrier = kind === "carrier";
  const email = carrier ? "logistics@build.sa" : "cs@build.sa";
  const subject = isRtl
    ? `طلب تجديد دعوة ${carrier ? "ناقل" : "مورّد"}`
    : `Request a new ${kind} invitation`;
  return (
    <div className="invitation-recovery">
      <h2>{isRtl ? "تعذّر فتح الدعوة" : "Unable to open invitation"}</h2>
      <p className="text-secondary">{message}</p>
      <a className="service-link" href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}>
        {isRtl ? "اطلب رابط دعوة جديدًا بالبريد" : "Request a new invitation by email"}
      </a>
    </div>
  );
}
