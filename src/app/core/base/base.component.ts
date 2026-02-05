export abstract class BaseComponent {

  protected notify(message: string): void {
    alert(message);
  }

  protected logError(context: string, err: any): void {
    console.error(`[${context}]`, err);
  }
}
