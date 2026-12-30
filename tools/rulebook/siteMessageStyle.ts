export function siteMessageStyle(messageClass: string): string {
  return [
    `.${messageClass}{display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-height:100vh;padding:24px;background:var(--cave) url("/backgrounds/home-wall.webp") center/cover}`,
    `.${messageClass} div{display:flex;flex-direction:column;gap:16px;box-sizing:border-box;max-width:600px;padding:32px;border:1px solid transparent;border-image:url("/hide-panels/hide-edge.webp") 36/24px/7px round;border-radius:14px;background:url("/hide-panels/hide.webp") 0 0/600px #483424;color:var(--light);text-shadow:0 1px 2px rgba(0,0,0,.85)}`,
    `.${messageClass} h1{display:block;margin:0;color:var(--gold);font-size:26px;filter:none}`,
    `.${messageClass} p{margin:0;font-size:18px}`,
  ].join("\n");
}
