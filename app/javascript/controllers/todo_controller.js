import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["checkbox", "title"]
  static values = { completed: Boolean }

  toggle() {
    this.completedValue = this.checkboxTarget.checked
    this.updateStyle()
    this.save()
  }

  updateStyle() {
    this.titleTarget.classList.toggle("completed", this.completedValue)
  }

  save() {
    fetch(this.element.dataset.url || this.url(), {
      method: "PATCH",
      headers: {
        "X-CSRF-Token": document.querySelector("meta[name=csrf-token]").content,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        todo: { completed: this.completedValue }
      })
    })
  }

  url() {
    return `/todos/${this.element.id.replace("todo_", "")}`
  }
}
