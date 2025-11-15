(async () => {
  function pushParams(params) {
    const u = new URL(location.href);
    for (const [k, v] of Object.entries(params)) {
      if (v != null && v !== "") u.searchParams.set(k, v);
    }
    history.replaceState({}, "", u.toString());
  }

  const clickUrl = new URL("../clickid.php", window.location.href);
  const clickReq = fetch(clickUrl.toString(), {
    method: "POST",
    credentials: "include",
  })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .catch(() => null);

  const gtgUrl = new URL("../gtg.php", window.location.href);
  const gtgReq = fetch(gtgUrl.toString(), {
    method: "GET",
    credentials: "include",
  })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .catch(() => null);

  const [clickRes, gtgRes] = await Promise.all([clickReq, gtgReq]);

  const updates = {};

  if (clickRes && clickRes.ok && clickRes.clickid) {
    localStorage.setItem("rt_clickid", clickRes.clickid);
    updates.clickid = clickRes.clickid;
  } else {
    const u = new URL(location.href);
    const fromUrl = u.searchParams.get("clickid");
    const fromLS = localStorage.getItem("rt_clickid");
    if (fromUrl && !fromLS) localStorage.setItem("rt_clickid", fromUrl);
    if (!fromUrl && fromLS) updates.clickid = fromLS;
  }

  if (gtgRes && gtgRes.success) {
    localStorage.setItem("gtg", gtgRes.gtg === null ? "null" : gtgRes.gtg);
    localStorage.setItem("gtgTraffic", gtgRes.gtgTraffic ? "true" : "false");
  } else {
    localStorage.setItem("gtg", "1");
    localStorage.setItem("gtgTraffic", "false");
  }

  if (Object.keys(updates).length) pushParams(updates);
})();
