export default function createNewBookForm(onSubmitBookDetails) {
  const form_container_element = document.createElement("dialog");
  form_container_element.classList.add("new-book-form-container-element");

  const form_element = document.createElement("form");
  form_element.classList.add("new-book-form-element");

  const book_fields = [
    {
      label: "Book name",
      id: "book-name-input-element",
      name: "bookName",
      element: "input",
      type: "text",
      required: true,
    },
    {
      label: "Description",
      id: "book-description-textarea-element",
      name: "bookDescription",
      element: "textarea",
    },
    {
      label: "Author",
      id: "book-author-input-element",
      name: "bookAuthor",
      element: "input",
      type: "text",
      required: true,
    },
    {
      label: "Number of pages",
      id: "book-number-of-pages-input-element",
      name: "bookNumberOfPages",
      element: "input",
      type: "number",
      min: "1",
      step: "1",
      required: true,
    },
  ];

  book_fields.forEach((book_field) => {
    const form_field_element = document.createElement("div");
    form_field_element.classList.add("new-book-form-field-element");

    const field_label_element = document.createElement("label");
    field_label_element.htmlFor = book_field.id;
    field_label_element.textContent = book_field.label;

    const field_input_element = document.createElement(book_field.element);
    field_input_element.id = book_field.id;
    field_input_element.name = book_field.name;
    field_input_element.required = book_field.required ?? false;

    if (book_field.type) {
      field_input_element.type = book_field.type;
    }
    if (book_field.min) {
      field_input_element.min = book_field.min;
      field_input_element.step = book_field.step;
    }

    form_field_element.append(field_label_element, field_input_element);
    form_element.appendChild(form_field_element);
  });

  const form_actions_element = document.createElement("div");
  form_actions_element.classList.add("new-book-form-actions-element");

  const close_form_button_element = document.createElement("button");
  close_form_button_element.type = "button";
  close_form_button_element.textContent = "Close";
  close_form_button_element.addEventListener("click", () =>
    form_container_element.close(),
  );

  const submit_form_button_element = document.createElement("button");
  submit_form_button_element.type = "submit";
  submit_form_button_element.textContent = "Add book";

  form_actions_element.append(
    close_form_button_element,
    submit_form_button_element,
  );
  form_element.appendChild(form_actions_element);
  form_element.addEventListener("submit", (event) => {
    event.preventDefault();

    const form_data = new FormData(form_element);
    onSubmitBookDetails({
      title: form_data.get("bookName"),
      author: form_data.get("bookAuthor"),
      description: form_data.get("bookDescription"),
      pages: Number(form_data.get("bookNumberOfPages")),
    });
    form_container_element.close();
  });

  form_container_element.addEventListener("close", () =>
    form_container_element.remove(),
  );
  form_container_element.appendChild(form_element);
  document.body.appendChild(form_container_element);
  form_container_element.showModal();
}
