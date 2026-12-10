/* Lo-fi wireframes, drawn in greyscale HTML so they scale crisply and export as images. */

const X = ({ h, label, style }: { h: number; label?: string; style?: React.CSSProperties }) => (
  <div className="wf-x" style={{ height: h, ...style }}>{label && <span>{label}</span>}</div>
);
const T = ({ w = 100 }: { w?: number }) => <div className="wf-t" style={{ width: `${w}%` }} />;
const Head = () => (
  <>
    <div className="wf-bar" />
    <div className="wf-head"><div className="wf-logo" /><div className="wf-links">{[1, 2, 3, 4, 5, 6].map((i) => <i key={i} />)}</div><div className="wf-icons"><i /><i /><i /></div></div>
  </>
);
const MHead = () => (
  <>
    <div className="wf-bar" />
    <div className="wf-head"><div className="wf-icons"><i /></div><div className="wf-logo" style={{ margin: "0 auto" }} /><div className="wf-icons"><i /><i /></div></div>
  </>
);
const Card = () => (
  <div style={{ display: "grid", gap: 5 }}>
    <X h={90} label="product" />
    <div style={{ display: "flex", gap: 3 }}>{[1, 2, 3].map((i) => <span key={i} style={{ width: 8, height: 8, borderRadius: 9, border: "1.5px solid #222" }} />)}</div>
    <div className="wf-h sm" style={{ width: "60%" }} />
    <T w={80} /><T w={40} />
  </div>
);
const Foot = () => <div className="wf-foot">{[1, 2, 3, 4].map((i) => <div key={i} style={{ display: "grid", gap: 4 }}><div className="wf-h sm" style={{ width: "50%", height: 8 }} /><T /><T w={70} /><T w={60} /></div>)}</div>;

export function WfHomeDesktop() {
  return (
    <div className="wf" id="wf-home-desktop">
      <Head />
      <div style={{ position: "relative" }}>
        <X h={220} label="Hero: full-bleed lifestyle photo" />
        <div style={{ position: "absolute", left: 16, bottom: 16, display: "grid", gap: 6, width: "40%" }}>
          <div className="wf-h" style={{ width: "90%", height: 26 }} /><T w={80} /><div style={{ display: "flex", gap: 6 }}><div className="wf-btn fill" /><div className="wf-btn" /></div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 30, padding: 8, borderBottom: "1.5px solid #222" }}>{[1, 2, 3].map((i) => <T key={i} w={12} />)}</div>
      <div className="wf-pad">
        <div className="wf-cols" style={{ gridTemplateColumns: "1fr 1fr" }}><X h={120} label="Promo tile" /><X h={120} label="Promo tile" /></div>
        <div style={{ display: "flex", justifyContent: "space-between" }}><div className="wf-h" style={{ width: "25%" }} /><T w={10} /></div>
        <div className="wf-cols" style={{ gridTemplateColumns: "repeat(5,1fr)" }}>{[1, 2, 3, 4, 5].map((i) => <Card key={i} />)}</div>
        <div className="wf-note">↔ horizontal scroll rail, snaps per card</div>
        <div className="wf-h" style={{ width: "25%" }} />
        <div className="wf-cols" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>{[1, 2, 3, 4].map((i) => <X key={i} h={110} label="Category" />)}</div>
      </div>
      <div className="wf-cols" style={{ gridTemplateColumns: "1.1fr 1fr", borderTop: "1.5px solid #222", borderBottom: "1.5px solid #222", gap: 0 }}>
        <div className="wf-pad" style={{ alignContent: "center" }}><div className="wf-h" /><T w={80} /><T w={60} /><div className="wf-btn fill" /></div>
        <X h={130} label="Collab photo" style={{ border: 0, borderLeft: "1.5px solid #222" }} />
      </div>
      <div className="wf-pad">
        <div className="wf-h" style={{ width: "25%" }} />
        <div className="wf-cols" style={{ gridTemplateColumns: "1fr 1fr" }}>{[1, 2].map((i) => <div key={i} style={{ display: "grid", gap: 5 }}><X h={100} label="Story" /><div className="wf-h sm" /><T w={80} /></div>)}</div>
      </div>
      <div style={{ background: "#222", padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "grid", gap: 5, width: "50%" }}><div className="wf-h" style={{ background: "#fff" }} /><div className="wf-t" style={{ background: "#777" }} /></div>
        <div className="wf-btn" style={{ borderColor: "#fff", background: "#fff" }} />
      </div>
      <Foot />
    </div>
  );
}

export function WfHomeMobile() {
  return (
    <div className="wf" id="wf-home-mobile" style={{ width: 260 }}>
      <MHead />
      <div style={{ position: "relative" }}>
        <X h={260} label="Hero photo" />
        <div style={{ position: "absolute", left: 10, right: 10, bottom: 12, display: "grid", gap: 6 }}>
          <div className="wf-h" style={{ width: "80%", height: 30 }} /><T w={90} /><div className="wf-btn fill" style={{ width: "100%" }} />
        </div>
      </div>
      <div className="wf-pad">
        <X h={130} label="Promo tile" /><X h={130} label="Promo tile" />
        <div className="wf-h" style={{ width: "50%" }} />
        <div className="wf-cols" style={{ gridTemplateColumns: "1fr 1fr .4fr", overflow: "hidden" }}><Card /><Card /><Card /></div>
        <div className="wf-note">Rail peeks the next card</div>
        <div className="wf-cols" style={{ gridTemplateColumns: "1fr 1fr" }}>{[1, 2, 3, 4].map((i) => <X key={i} h={90} label="Cat." />)}</div>
      </div>
    </div>
  );
}

export function WfCollection() {
  return (
    <div className="wf" id="wf-collection">
      <Head />
      <div style={{ position: "relative" }}>
        <X h={110} label="Category banner" />
        <div style={{ position: "absolute", left: 16, bottom: 12, width: "30%", display: "grid", gap: 5 }}><div className="wf-h" style={{ height: 24 }} /><T w={80} /></div>
      </div>
      <div className="wf-pad">
        <div style={{ display: "flex", gap: 6 }}>{[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="wf-btn" style={{ width: 54, background: i === 2 ? "#222" : undefined }} />)}</div>
        <div style={{ display: "flex", justifyContent: "space-between" }}><div style={{ display: "flex", gap: 6, alignItems: "center", width: "30%" }}><T w={40} /><div className="wf-btn" style={{ width: 50 }} /></div><div className="wf-btn" style={{ width: 110 }} /></div>
        <div className="wf-note">Filter chip + sort select update the grid without a reload</div>
        <div className="wf-cols" style={{ gridTemplateColumns: "repeat(4,1fr)", rowGap: 14 }}>{[1, 2, 3, 4, 5, 6, 7, 8].map((i) => <Card key={i} />)}</div>
      </div>
      <Foot />
    </div>
  );
}

export function WfProduct() {
  return (
    <div className="wf" id="wf-product">
      <Head />
      <div className="wf-pad">
        <T w={20} />
        <div className="wf-cols" style={{ gridTemplateColumns: "1.25fr 1fr", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "36px 1fr", gap: 6 }}>
            <div style={{ display: "grid", gap: 5, alignContent: "start" }}>{[1, 2, 3, 4].map((i) => <X key={i} h={36} />)}</div>
            <X h={250} label="Main image (sticky)" />
          </div>
          <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
            <div className="wf-h" style={{ width: "70%", height: 30 }} /><T w={90} /><T w={30} />
            <div className="wf-h sm" style={{ width: "25%" }} />
            <div style={{ display: "flex", gap: 6 }}>{[1, 2, 3, 4].map((i) => <span key={i} style={{ width: 20, height: 20, borderRadius: 20, border: "1.5px solid #222", background: i === 1 ? "#222" : "#fff" }} />)}</div>
            <div style={{ display: "flex", gap: 6 }}><div className="wf-btn" style={{ width: 60, height: 24 }} /><div className="wf-btn fill" style={{ flex: 1, height: 24 }} /></div>
            <div className="wf-note">Add to bag opens the cart drawer</div>
            <T w={70} /><T w={60} /><T w={65} />
            <div style={{ borderTop: "1.5px solid #bbb", paddingTop: 6, display: "grid", gap: 6 }}>{["About", "Shipping", "Warranty"].map((t) => <div key={t} style={{ display: "flex", justifyContent: "space-between" }}><T w={30} /><b>+</b></div>)}</div>
          </div>
        </div>
      </div>
      {[0, 1].map((i) => (
        <div key={i} className="wf-cols" style={{ gridTemplateColumns: "1fr 1fr", gap: 0, borderTop: "1.5px solid #222" }}>
          {i === 0 ? <X h={110} label="Feature photo" style={{ border: 0 }} /> : null}
          <div className="wf-pad" style={{ alignContent: "center", background: i === 0 ? "#d0d0d0" : "#fff" }}><div className="wf-h" /><T w={80} /><T w={60} /></div>
          {i === 1 ? <X h={110} label="Feature photo" style={{ border: 0 }} /> : null}
        </div>
      ))}
      <div className="wf-pad" style={{ borderTop: "1.5px solid #222" }}>
        <div className="wf-cols" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div style={{ display: "grid", gap: 6 }}><div className="wf-h" style={{ width: "30%" }} />{[1, 2, 3, 4].map((i) => <div key={i} style={{ display: "flex", gap: 10, borderBottom: "1px solid #ccc", paddingBottom: 4 }}><T w={35} /><T w={40} /></div>)}</div>
          <div style={{ display: "grid", gap: 6, alignContent: "start" }}><div className="wf-h" style={{ width: "40%" }} /><T w={50} /><T w={40} /><T w={45} /></div>
        </div>
        <div className="wf-h" style={{ width: "20%" }} />
        <div style={{ border: "1.5px dashed #999", height: 40, display: "grid", placeItems: "center", color: "#777" }}>Reviews (empty state)</div>
        <div className="wf-h" style={{ width: "25%" }} />
        <div className="wf-cols" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>{[1, 2, 3, 4].map((i) => <Card key={i} />)}</div>
      </div>
    </div>
  );
}

export function WfCart() {
  return (
    <div className="wf" id="wf-cart" style={{ width: 260 }}>
      <div className="wf-head" style={{ justifyContent: "space-between" }}><div className="wf-h" style={{ width: "50%" }} /><div className="wf-icons"><i /></div></div>
      <div className="wf-pad" style={{ borderBottom: "1px solid #ccc" }}><T w={70} /><div style={{ height: 6, background: "#ddd", borderRadius: 4 }}><div style={{ width: "60%", height: "100%", background: "#222", borderRadius: 4 }} /></div><div className="wf-note">Free-shipping progress meter</div></div>
      <div className="wf-pad">
        {[1, 2].map((i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "50px 1fr 30px", gap: 8, borderBottom: "1px solid #ccc", paddingBottom: 8 }}>
            <X h={50} /><div style={{ display: "grid", gap: 4, alignContent: "start" }}><div className="wf-h sm" style={{ width: "70%" }} /><T w={40} /><div className="wf-btn" style={{ width: 54, height: 14 }} /></div><T />
          </div>
        ))}
      </div>
      <div style={{ height: 80 }} />
      <div className="wf-pad" style={{ borderTop: "1.5px solid #222" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}><T w={30} /><T w={20} /></div>
        <div className="wf-btn fill" style={{ width: "100%", height: 24 }} />
      </div>
    </div>
  );
}
