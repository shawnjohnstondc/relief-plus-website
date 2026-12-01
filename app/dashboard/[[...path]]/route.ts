import { isIP } from "node:net";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const upstream = "https://relief-plus-proactive.shawnjohnstondc.chatgpt.site";
const clinicOrigins = new Set(["https://www.myreliefplus.com", "https://myreliefplus.com"]);
const dashboardIconPath = "/dashboard/relief-plus-icon-v1.png";
const dashboardIcon = new Uint8Array(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAMAAAAKE/YAAAABC1BMVEX///8SOzwSPD0ROjsROToSOjwQNzgONjgQNTYWOzoNMzQRODoTOzwQODoOODoLLjALLCwTOz0TPD0ROTsTODYYPToFMzwOLy5HVzdbYTaRfjL9uin6uCjEmizrrinusSnytCqXgzIRNznDmSsWPkAWP0CWgy8FMTMDLjA/YmFdeXVbdnRXcm9Namg3WlktUVEaQkIZQD6qtrD///v89+f+/e3t7ODe4NTO0sins6xyiYUXPz/179728OH78+OaqaOrtq6Fl5ElSkuptK2OoJvk5dgALT3+/vHBx7w9VDtAVDnLnjCnijAtSjl2cTTMnyyNnpm5wrkyVlVogHwIKCiRopyGmZT/wCgPMC4KGTa9AAAAAXRSTlMAQObYZgAAE/NJREFUeNrtnYl7E7cSwDHoygZ23SYmbRNeILW7JjQhL9iQo4Zy5KV3gYaW//8vebo10mq1h5O0fF8FSXz7t7Ozo5nRSLpx49/297fBzcEtryF0q1XjbxuIZu4OKi8YNH3CzUEPYITjDaHgrmwEwUYI/y+b/CseoOIGk78YJa4hFL5TNPvpnYhXNBBG4acy5n0RkyCUUo1AxWv4HZplGRMto+JXpFH5SzzLiHwFEwfkHQoW398SeVUAB6K0jeP5otHMVN3gXyjviSahGWVxWtDEyzMnf0rBF2B8uwXyHe/k5zl/Y87/ISmAXMBBWNUUDBNAzNzt0NRH2IOVx4Gow25S74ERslSNnL8917KQshQ3uPCUbBjtAZhAD+RPhbSQJFlpuPxWoFpIXYXy7MNYFOEDDUK3+kNojrQAE8LGmhlJnUAEnv0mtOBOURQt3sXqJWHELYFW6jV7gBEUcmtiDjgcDgv+b1io2/yxIaCu5Rdmg7IUdK5PPP6sTs6GmVRlXCSZFbW5wW9m8oGEiJn+I61cQlnyXF9jeDXG/Jlljog4cbbVM4X5M7TihtQKknktU8ZZ9UC1OmK6GoTv1F6DWpNjwuRY6ndM7uag9MukpJ2GQFbRh2hq01NJA8qUYaIBdS7tmNTrm1V9XtHq7DHrm+7MF1Jxh0X09Pudn3ypeUL15ra7q3TgoK8iLFQQJW2EqwotHs61xQhOq5Hx0GnvsAqthahuq4eG5liijBj8htSMhhqiVeTzWD8oexNFTZmWCjGqpz7Pv4IYIRXvh4DXsqpjhKGTELhdsPnQ+m23fEGvAGbZoxJ48NVTiDo37YLVeo/CGWPg2KFeWxNSUQ7sjDNJnM56KEvmyxWiJZgR0W6eFg2Fem0+aQ1CI6AdJCIg8/2BOgYY9YJsel6DOmjkLkfq1BqKWnt2OYpAW/nCj+8MlYCtSLoi6kwiqTfcCrRDqUeNxnZC6MBMpF4ZnfYuaCVqwW5dJ+wcvpumL0xAIytjLx7y/3SCRoHBBubGyB36IOGluGo+xUKTqNEnroeoNyAdmD0TZ/olaCgNdeZ6cxs32gNXB8WiNs70wQT0x9GotLUqOXNOGOhLmdMS4qAddQRaqj3xiIF/k+kbvuejekIvJG0l6HjEqyUjOzYKDYgHfVNdCHlu+m+/YyGA2fXQ8GwC+rZKonW4GvLa00mg3XOetVFqpK/eXDPbr9aXs89c9ZFYRGFaybkSp9OM2tNqFJuai9FAK1/vtom8JbRvc3yPo4Havz4b7IancSLRYHIOwOdi2lxLZgONtPdvjQeAVj4LY0k5h1GIr9qpLpsF1kLogwz44ReKxwjNKIWu3pp3HSqdVoEEC51jz+FPhVLq3GpTUmM23Ed754e4q0iri4xrjKHWn3Y7Dt0UzhYm+LKRibwxHNoLlcUcUgPtmeT19XXfviJ7jVImrG8aOrdJqg4ZAxMZ2ABRwovzUAw1uw/NlTlTr5HQ6+uhA2n8EAbyARTaaQctUl/mFSDl1i4ZI5BNdKsiWt2UwgpVAbqR6Sel7q6j9ZFrmP8bGZePOh5Pp2/b1EHXVEfyIBy0vUCtCrDMPKWYMb7rtxy7+DpTnaGKb3W2KdRp5HKYy2EP/QaMv5HzhlHodfzFl177wncqnMMUgZYaoh0mrUaM0bDpS7rxqHwtGWaZtfiZzzy6+9Xm1qbXvrw7ilBzmeIodK7zq8TEXDb7SuQnmEs1B4fBzKHEFAtwF/ChzPafI3Rv6z/b913b3nxgoYmfQtWcOxBaRlsOWlz3ubyfwyS3jmuoM2ggqiSh7QmkrTVH2Q35jnX69db9+xFodTXmjjliPZSkTQ5eZtJlKt0PVWsiW/vG3BwziyiKNINa4vbKXM/T0Lnov1VmH0ehraQlXh7EhWFEFUS60sDmbiwm0G+dSrX9KDNvqoXWaUUhu9yz9Dsm+29EnaMcdQ/0vMBWnRCStkGM6G6kCVoPn0AkH1peinnePaSOu54U1VoZxmx4zaG366DdABv8bE89ZA7B73PHqk3Gorsaq88a8x/ebfGH1dPinmrjUcWXozSWxGUgJRBC39/85u4oKZAQGrZyWvZptJqho34+UXQETjJpSbeCNtkFPKYPd3d3H+2a5m6B2+HTj77d2398QMtphsUZwMCLcMyB2xfT6f+2gB5EnpmUh09m8+5t9vTZ0fHJ/mlZ2vSosuR6/I6FruplQo/Lw/l3i+7t+XNxqLNnL/bwlI6cp06UU8BIeJnn9/pB4yj093NO0KcJdE7+7OWrKZ4458cMH+Nm6FFvSb/uC63IOfd3bzi29SCdWkjPWTV+IyZp4GFfJ7Tgns3PTig9hQli0bjLLNzm/K76XdHpr/4nOm75ZG7965bqsTS0wD7/4XF56uWBEf7xp5/4f9N+/DmE/uXXn2D7Mb9eaI49f/po6kHnv2xytC3ZBKSPLNuW1zZ/C3T8yqGFjrws4XX36/2ObfP3QNQ7Vw7N2/nbEkL/pyP01r38mtVDCvv8RfnJQXPqk+mkN/Rme+jJJULzy/FRObkG6PGlQs+ePqafmqS5qN9ln5qkpVqX408N+vns7AB9ctCL85fTUwm9fTnQg2uA5qJ+hf5pklYBQIOxHl2xpFPWIxawzM/n8+eLpAE5ovjvguad8qv996rt78sf8XvvjzdHi/NZUtr7WR/orXv4EqDfXqBKCpiWZZnvn5wlVEpciuPuXt725s/L6/Ti/I3pkmU2x+Rv+K18evB2VivsxfwHyl+Yf7MlHWbhSG9txWVr3Wr5x/jTkYGitoEtl/R0UhNyjtH026e11Nx+SJn96LffA3IRuYCnf/o1D3KgPUyegB7XRsqT6cOn9VZvT/aKKjo0Iyx3v96MxIh3TSDJm0v8IjAS0BW6rIfGp9PdOr1ezE/K6jnK720m8h5qtAtGxijMml4CNMbluxrqxfmHltCjeNnectCTBPO43KvR6sX8+8jhtoJWszf03IadZa1HNDV9FKfm5iPvCm2qTuzASzi61Rp6moTGtXZnfhR5dRX6KzgSAIu5G6En/ayHfOeH8/g7Zx2hTZWTyLhmZkw/pR7LQL+c10GPu0DLQhY9/ukKwHtL+jQN/eelQFdrnMSgR287nZb0uDxuo9MofSGqSpagSkbZj5TJO+4paYyP6qB/oDFJb9VDh4VZpAm6t53en9X1iIfWTpv5ZHWSlvpsK6REYVZmCgb1fIbBZdrpSfki0SOOfQPMb9AGaD30ry9FAb3aDzqhHuPp3jwdcNm6Yz3MfG9r+/72tgwNtkWT0OvroJqMuCklwoCsXrZ6TMpXz2p90/leCXoMRT3Kf/nLL/f46zcF7Uak5UwYWz+mofFlQY/x9PHRvMGfBtXd60Kvf33w4JsHoP3GPTsh6CzbgJNNTNUbI6s9fY/xOLB6/P5kjMpy92kicpGRrS2U1qVi6yioYboraoQEoq4MIcQcprZ7q306lz8vcDVGzMpyerB7NJ81pWuM1Cw3rBaTbV0ptKnAMdX2Rl/I6nLROGj7j06Oz+bJVMlsL1OCDmpU1yuNP7ihmIkryraFIqu9sqaxkVo5TpvM18yPkK7ZrJTXhsTso0C+GMKJSHbaS1KnD7ulxdpkmMaq3s4hb4TV48whXwhoWHyujCDtcyEukcujPvOGKnb76GB529j4uKGQLy6yoGJeVSVfIzTvDqcjXzlc6d5HjftxQz/ApTwsRMVCOHdHGOrVXrm8XoJ++jjDQUEWLDfc4LwbGli04ZARVJlxRB301Q9fCEM5HTnDBSoLBR9oF7pJyxFG5Nes0/OjMcJuvoUugeTGWElVsV+4JplRGDHLLhFdovVo0I69cuSgixi0wTV1yqgKzQB0TWXN+eUNyfHAYYQRnIeqp3SEaiFUWc7NjE0LRHKWAtm5nhHb+btc99+mBt/MDg6VeZiYKdMMfYkXIveUDig2ygHdIETAJBFu5LSjEZ9rqQ+aXQv0Yv5MWTvkKpHd/B8wgUsWrqPkXC/mfI8rHd3icn6c2W6l0L4b8eZOgqggOUFNXhLXAL04PzoAhsP4bpCuZUFuAH11FyJ3/l5gqpcqcGXqgQluPRWw2ctbHnrxfH72qARfaEww6VM4rF0AdpXQYmxx8eFAJg20b6cL1hlBS0FfoZ2enS9e7JdoAk6sk3OfCm2rHlcGPTs/evm+pBOb/nTK0ZN5WZ22tbAJ/+jhwZSO4bQ4vXZG1pd5SUmbCuVZ0nsuD6A2KkkL56138X4r6Dovb3Z2pNqzeapHQd5cPtWvXCZ0TdF3fapXzA3B+auzWUN05UEPFfQScyM0dL+sqUqqT6Z7s5Ra7+k0tp4mqztwsgQ0a5J0i1TvZPo24XLPnr0C8/4NNCHLakfWN5c3bsj5q9cdZnC+saTubzsw0mursKR6HNerh9F7+n6RUus/prq6nsL5caSvlSYyHmb91OPt1F2tJ6mY7Ok+VdPolahVeJKxfp04MdBoZ8nRrWS/yb3SDHjv0uaJOLuXinALZCSdDGzbDMlRbvfqqecvy7HOSFvoiwuZ2u+uHaJTBZLGvSUtag7mSbtXYqgfKkXHWE/o7FLUQwwMfUio9fzoFLtVFpaCFj1UkfWMEcWYy2mbsU6dgZ/qeX5OP4rsMqA7DxTBAZdxtr9IhYi7IodHbBQgJN0dWmcBm6Bx63KgtN2bnT2mpifX0EXWNd4ymctloIMB/bTdm78T1yIB+lEJx1sLethwISahgxqj/CBl9+Q4LRR15+hFD24VApqmTB5OeXmjSq1VKjSbPSyNv1NI/7RrX67X5FHTt3urR2XuGvf3vkvnprFNIshkLsOoWx/OzJxz0rNziQ3oJ+2eHG4BmY/hRdZRp6VGF6p6omfnUoXO3i/S01xczDW0Kd2WxEq3tKCT0LhbOdB4mrZ7rzLsMr3SAWmr1mpOPLHL5PS1HtGyzdRwh6h91KGiEbVYOqOL52GW7qS9u/EYdP6qye6ZgU9jrFlHaFPwsXQ3DibOpu3eYr80YV4hoQvG2mV41WCcXSGE9sl7eEUqcHBkNH1znlCQI5hM0APfbXsWbvLcEqlkSZOHzBoVOq2ftHtvVMdou5h20GbBsGWhbTQulkEioLQ56e+JRAhG9mIcdoIWUYvWjqyfetgSNzlQYgubG+zeYnZ2QLVad4UG9Zs0HW4dNkgarChjhypTI6aL88NSr9FV9IAuLPTqUtBg+XmiOrhWdk93MZ2glVu6hJ3WxYSwGttQ19fWq/e+z9S12BraLtxnVheiPR0mI2m7TrVcpE8pyGkqv8ftXq7MHpdb0aYjd/VLALpnLu/Uaoe3MG0LuyeqPqRvLA4VdYem/SV9CjJ0hpppg91o90ZiTLltAtWt61gEtaZ1pdvRRUm+m8se0WcGq12elieJ1UxmRyOEOTR3jtv4pq5SDKxFnYCeHj6Zz8Usw7A9+SCToYjEKrIFx/T1k7rFYc7nTw6pgh52UGnmLaCdCLeyk8Pj49f8P2/y12t16/hwNwN5+UoducjvHdt3iL/Hosk74vOOH2dIQTPUlVkt05OAxtk0sWgRiq7tbwpiUoshTWVf0QHaq5gU0IloXFTqTlSTNbxjeZf/HnnFlwzB1ebNsPdIrTk1OT2FS7io+lcD3RySR5gboRuiYzchwt1jzYPIpiioLTRjAbOG/qx7Xo1ZZF8eenlxPywNqmO0n9dYjFBZDk5tGaAXY73ThRhDp8vVxxC/HF6Xnng1VO7oZJTKGsYxqhot50GZZW9RTzkzf+XPzNeR+HYLui5vmLWTszerSEPfhKuTN3wE9gx9EXTD0GzLGVdy9Vz1g9TmRXZ15UIVfbQzHVVob8H9pLG0K7J5SwvC1/nzf6hZv5vxMIGZjYEYeHdL5tB2IOwvXh9X4VzNqYOr4JPIqQ0nWzGz14dYCy2rzMHqpojGSIvHB3Ynl8Txmn0+gGmrK1BsWvMZ9EEt87uBoN3y00Kp09S5XBjUXkd159YeVmXZcTWlkKrF19vLOdxER073Cjc3iL9Zrb6qd1pjWeJbjVkN5xGadVsZUaWDLR3S6B466EawUUD0eGMbSzRdteq81uw50PYarOxW5GlHvagNdIfvBF9ZxW3j1EWZjaC9vVFqPwesOtvqq+EMj/bE0T4IroBumXdutKDuDh1S2M6pDTKYEAf3ZTJbXwS7FN1OXIbepjQtEvc+iPdwbUeLQDm1Wh7XLZFrV1RH4YaJcYTciDojtfXjycdT0P5sIWdygi27wNZKK9EtrKrQZqX1QNTBrjqRNepRok7ej1qDjq+AigHXU69uYXVjreZ8506rSWhHULh7ZvzaCpSB+AoRbj9gF8OvMA9iW8mlLIjaYjK+5ZLb4KUSLEVWrvY2xzHMRRHbM8FsEKCYd2Kbya3EofPcrg+vN06xuwjprUejbrTIJVe6JWS2X5N/WbBqf7BhHaXelko12/atpKD97RYj9j8Dik9MLscuXB5/h2GNbK/n78OAMK7f1DGi06L5y9fr/jmyyR5xG5eCryY6+U5aLuVvl6y3q2Wj1Halt+NabbEhB41tmmr2zKPxnUjbblsqnTS76DhC6R1tBzXmOvf2oWjetyGEBjsANjPnNuzQ6rzSZhfbql4L6tzf5SCFoU9w8kAq29kaEXvLuqP0LqUpaesFgpUx8GSe2Zt2gwParnnIucN1l57qhlZb7hm8AzquSHirQgJmN5qAX2+2NLEby+j1sr0dgsUzVGYsCa3dlgx5IWGbdvOzNvmEwD2Lby4Y25qr0mG6HX/BF30+6L4V9mAwuHP79h2/7aytrd1ZU+3OnTX9qP67Zu6bV6zpR+zj6iXwM+yttdVV954Buvnv1un/gPZ/1tHAcat4uTQAAAAASUVORK5CYII=", "base64"));
const sessionName = "__Secure-rp_dashboard";
const eventPath = /^\/api\/schedule\/events\/[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/;
const photoPath = /^\/api\/schedule\/photos\/[\da-f]{64}$/;
const partPath = /^\/api\/schedule\/parts\/[\da-f]{64}\/(?:0|[1-9]\d?)$/;
const transferId = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/;
const documentPolicy = [
  "default-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:",
  "style-src 'unsafe-inline'",
  "connect-src 'self' blob: data:",
  "img-src 'self' blob: data:",
  "worker-src 'self' blob:",
].join("; ");

function responseHeaders() {
  return new Headers({
    "Cache-Control": "private, no-store, max-age=0",
    "Vercel-CDN-Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow, noarchive",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Content-Security-Policy": documentPolicy,
  });
}

const signIn = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Dashboard sign in | Relief Plus</title>
<link rel="icon" type="image/png" sizes="180x180" href="${dashboardIconPath}">
<link rel="apple-touch-icon" sizes="180x180" href="${dashboardIconPath}">
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#f5f4ed;color:#142b27;font:16px/1.5 Arial,sans-serif;display:grid;place-items:center;padding:24px}main{width:min(100%,410px);padding:clamp(25px,6vw,38px);background:#fff;border:1px solid #d5ddd6;border-radius:15px}.brand{display:flex;align-items:center;gap:10px;color:#173c31;font-size:21px;font-weight:650}.mark{display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:#244d40;color:white;font-family:Georgia,serif;font-weight:400}h1{margin:28px 0 20px;font:2.25rem/1.15 Georgia,serif;letter-spacing:-.03em}label{display:block;font-weight:600;margin-bottom:6px}input,button{width:100%;min-height:48px;border-radius:6px;font:inherit}input{padding:10px 12px;border:1px solid #84998d}button{margin-top:16px;border:0;background:#245140;color:white;font-weight:650;cursor:pointer}button:disabled{opacity:.65;cursor:wait}:focus-visible{outline:3px solid #71b099;outline-offset:3px}#notice{margin:12px 0 0;color:#8a3b28}#notice:empty{margin:0}a{display:inline-block;margin-top:24px;color:#3c6052;font-size:.9rem}
</style>
</head>
<body>
<main>
  <div class="brand"><span class="mark" aria-hidden="true">R+</span>Relief Plus</div>
  <h1>Staff dashboard</h1>
  <form id="entry">
    <label for="clinic-password">Dashboard password</label>
    <input id="clinic-password" name="staff-password" type="password" inputmode="numeric" autocomplete="current-password" maxlength="64" required>
    <button id="open" type="submit">Open dashboard</button>
    <p id="notice" role="status" aria-live="polite"></p>
  </form>
  <a href="/">Back to Relief Plus</a>
</main>
<script>
(() => {
  const entry = document.getElementById('entry');
  const input = document.getElementById('clinic-password');
  const button = document.getElementById('open');
  const notice = document.getElementById('notice');
  entry.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    let password = input.value;
    if (!password) return;
    input.value = '';
    button.disabled = true;
    button.textContent = 'Opening dashboard…';
    notice.textContent = '';
    try {
      const session = await fetch('/dashboard/session', {
        method: 'POST', credentials: 'same-origin', cache: 'no-store', redirect: 'error',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({password})
      });
      if (session.status === 429) {
        const seconds = Number(session.headers.get('Retry-After'));
        const minutes = Number.isFinite(seconds) && seconds > 0 ? Math.ceil(seconds / 60) : 0;
        throw Error(minutes ? 'Too many attempts. Try again in ' + minutes + (minutes === 1 ? ' minute.' : ' minutes.') : 'Too many attempts. Please try again later.');
      }
      if (session.status === 401) throw Error('That password didn’t match. Try again.');
      if (!session.ok) throw Error('The dashboard is temporarily unavailable. Please try again.');
      const workspace = await fetch('/dashboard/workspace', {credentials:'same-origin', cache:'no-store', redirect:'error'});
      if (!workspace.ok || !workspace.headers.get('Content-Type')?.includes('text/html')) {
        throw Error('The workspace could not be opened. Allow cookies for this website and try again.');
      }
      const html = await workspace.text();
      if (!html.includes('id="unlockForm"') || !html.includes('id="encryptedData"')) {
        throw Error('The workspace could not be loaded. Please try again.');
      }
      // Execute the protected application's own scripts in this origin.
      document.open();
      document.write(html);
      document.close();
      if (document.readyState === 'loading') {
        await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve, {once:true}));
      }
      const unlock = document.getElementById('unlockForm');
      const field = document.getElementById('password');
      field.value = password;
      password = '';
      unlock.dataset.clinicVerified = 'once';
      unlock.requestSubmit();
    } catch (error) {
      notice.textContent = error instanceof TypeError ? 'Check your connection and try again.' : error.message || 'Please try again.';
      button.disabled = false;
      button.textContent = 'Open dashboard';
      input.focus();
    } finally {
      password = '';
    }
  });
})();
</script></body></html>`;

function message(status: number, text: string, headers = responseHeaders()) {
  return Response.json({ error: text }, { status, headers });
}

function routePermitted(path: string, method: string, query: URLSearchParams) {
  if (path === "/api/schedule/events" && method === "GET") {
    return [...query.keys()].every(key => key === "cursor")
      && query.getAll("cursor").length <= 1 && (query.get("cursor") || "").length <= 8192;
  }
  if (partPath.test(path) && method === "PUT") {
    return [...query.keys()].length === 1 && /^[1-9]\d?$/.test(query.get("count") || "");
  }
  if (query.size) return false;
  if (path === "/workspace") return method === "GET" || method === "HEAD";
  if (path === "/session") return method === "GET" || method === "POST" || method === "DELETE";
  return (method === "GET" || method === "PUT") && (eventPath.test(path) || photoPath.test(path));
}

function sessionCookie(headers: Headers) {
  const matches = (headers.get("cookie") || "").split(";")
    .map(item => item.trim()).filter(item => item.startsWith(sessionName + "="));
  return matches.length === 1 && /^__Secure-rp_dashboard=[a-f0-9]{64}$/.test(matches[0])
    ? matches[0] : "";
}

async function handle(request: Request) {
  const here = new URL(request.url);
  const headers = responseHeaders();
  if (!clinicOrigins.has(here.origin)) return message(404, "Page not found.");
  if (here.pathname === dashboardIconPath && !here.search) {
    if (request.method !== "GET" && request.method !== "HEAD") return message(405, "Method unavailable.");
    const cache = "public, max-age=31536000, immutable";
    headers.set("Cache-Control", cache);
    headers.set("Vercel-CDN-Cache-Control", cache);
    headers.set("Content-Type", "image/png");
    headers.set("Content-Length", String(dashboardIcon.byteLength));
    return new Response(request.method === "HEAD" ? null : dashboardIcon, {headers});
  }
  if ((here.pathname === "/dashboard" || here.pathname === "/dashboard/") && !here.search) {
    if (request.method !== "GET" && request.method !== "HEAD") return message(405, "Method unavailable.");
    headers.set("Content-Type", "text/html; charset=utf-8");
    return new Response(request.method === "HEAD" ? null : signIn, { headers });
  }
  const path = here.pathname.slice("/dashboard".length);
  if (!here.pathname.startsWith("/dashboard/") || !routePermitted(path, request.method, here.searchParams)) {
    return message(404, "Page not found.");
  }
  const writes = request.method !== "GET" && request.method !== "HEAD";
  const site = request.headers.get("sec-fetch-site");
  if (writes && (request.headers.get("origin") !== here.origin || (site && site !== "same-origin"))) {
    return message(403, "Open the dashboard on the clinic website.");
  }
  const credential = process.env.RELIEF_DASHBOARD_SERVICE_TOKEN;
  if (!credential) return message(503, "The dashboard is temporarily unavailable.");

  const forwarded = new Headers({
    "Accept": path === "/workspace" ? "text/html" : "*/*",
    "OAI-Sites-Authorization": "Bearer " + credential,
    "X-Relief-Clinic-Origin": here.origin,
  });
  if (writes) forwarded.set("Origin", here.origin);
  const cookie = sessionCookie(request.headers);
  if (cookie) forwarded.set("Cookie", cookie);
  if (path === "/session" && request.method === "POST") {
    const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim();
    if (process.env.VERCEL === "1" && ip && isIP(ip)) forwarded.set("X-Relief-Client-IP", ip);
  }
  if (partPath.test(path)) {
    const upload = request.headers.get("x-relief-upload");
    if (!upload || !transferId.test(upload)) return message(400, "Invalid photo transfer.");
    forwarded.set("X-Relief-Upload", upload);
  }
  if (request.body) {
    const type = request.headers.get("content-type");
    if (type) forwarded.set("Content-Type", type);
  }
  const options: RequestInit & { duplex?: "half" } = {
    method: request.method, headers: forwarded, cache: "no-store", redirect: "manual",
  };
  if (request.body) {
    options.body = request.body;
    options.duplex = "half";
  }
  try {
    const result = await fetch(upstream + "/clinic" + path + here.search, options);
    if (result.status >= 300 && result.status < 400) {
      await result.body?.cancel();
      return message(503, "The dashboard is temporarily unavailable.");
    }
    const type = result.headers.get("content-type") || "";
    // A hosting login document is never part of the staff-facing application.
    if (type.includes("text/html") && (path !== "/workspace" || !result.ok)) {
      await result.body?.cancel();
      return message(503, "The dashboard is temporarily unavailable.");
    }
    if (type) headers.set("Content-Type", type);
    const retry = result.headers.get("retry-after");
    if (retry && /^\d{1,8}$/.test(retry)) headers.set("Retry-After", retry);
    if (path === "/session") {
      for (const line of result.headers.getSetCookie()) {
        const issued = /^__Secure-rp_dashboard=([a-f0-9]{64}|);/.exec(line);
        const maxAge = /(?:^|;\s*)Max-Age=(\d{1,7})(?:;|$)/i.exec(line);
        if (issued && maxAge) {
          headers.set("Set-Cookie", sessionName + "=" + issued[1] + "; Path=/dashboard; Max-Age=" + maxAge[1] + "; Secure; HttpOnly; SameSite=Strict");
          break;
        }
      }
    }
    return new Response(result.body, {status: result.status, headers});
  } catch {
    return message(503, "The dashboard is temporarily unavailable.");
  }
}

export { handle as GET, handle as HEAD, handle as POST, handle as PUT, handle as DELETE };
