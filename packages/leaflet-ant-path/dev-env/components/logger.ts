export default class Logger {
  private _element: HTMLElement;

  constructor(container: HTMLElement) {
    this._element = container;
    this.log("");
  }

  private _format(msg: unknown): string {
    return typeof msg === "string" ? msg : JSON.stringify(msg, null, 2);
  }

  log(message: unknown): void {
    const template = `
            <div class="col m6 s12">      
                <div class="card">
                    <div class="card-content">
                        <span class="card-title">Logger output</span>
                        <pre>${this._format(message)}</pre>
                    </div>
                </div>
            </div>
        `;
    this._element.innerHTML = template;
  }
}
