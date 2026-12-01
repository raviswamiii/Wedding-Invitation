import { wedding } from "@/data/wedding";
import { coupleName } from "@/lib/wedding";
import { Reveal } from "@/components/ui/Reveal";

export function GiftSection() {
  return (
    <section className="gift-section" id="gifts" aria-labelledby="gift-title">
      <div className="gift-wreath" aria-hidden="true"><span>✿</span><span>♡</span><span>✿</span></div>
      <Reveal className="gift-copy paper-texture">
        <p className="eyebrow">A note on gifts</p>
        <h2 id="gift-title">Your presence is our present</h2>
        <p>{wedding.gift.message}</p>
        <details className="gift-details">
          <summary>Gift details <span aria-hidden="true">＋</span></summary>
          <dl>
            <div><dt>Account name</dt><dd>{coupleName(wedding.couple)}</dd></div>
            <div><dt>Bank</dt><dd>{wedding.gift.bankName}</dd></div>
            <div><dt>Account number</dt><dd>{wedding.gift.accountNumber}</dd></div>
            <div><dt>SWIFT / routing</dt><dd>{wedding.gift.routing}</dd></div>
          </dl>
        </details>
      </Reveal>
    </section>
  );
}
