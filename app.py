from flask import Flask, render_template, request
from deep_translator import GoogleTranslator

app = Flask(__name__)

# Get all supported languages
languages = GoogleTranslator().get_supported_languages(as_dict=True)

@app.route("/", methods=["GET", "POST"])
def home():
    translated_text = ""
    selected_source = "auto"
    selected_target = "en"
    input_text = ""

    if request.method == "POST":
        input_text = request.form.get("text")
        selected_source = request.form.get("source")
        selected_target = request.form.get("target")

        try:
            translated_text = GoogleTranslator(
                source=selected_source,
                target=selected_target
            ).translate(input_text)

        except Exception as e:
            translated_text = f"Error: {str(e)}"

    return render_template(
        "index.html",
        languages=languages,
        translated_text=translated_text,
        input_text=input_text,
        selected_source=selected_source,
        selected_target=selected_target
    )

if __name__ == "__main__":
    app.run(debug=True)