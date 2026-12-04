# How to create the Google Form

The file `google_form_builder.gs` creates the full 10-question survey in your Google account. You do not need to install anything.

## 1. Open Google Apps Script

Go to <https://script.google.com> and sign in with the Google account that should own the form.

Click **New project**.

## 2. Paste the builder

1. In the Apps Script editor, open `Code.gs`.
2. Delete the default code.
3. Copy everything from `google_form_builder.gs` and paste it into `Code.gs`.
4. Click **Save**.
5. Rename the project to `Greater Male Traffic Survey` if you wish.

## 3. Run the builder

1. Select the function `createTrafficSurveyForm` from the function dropdown.
2. Click **Run**.
3. Google will ask for authorisation. Click **Review permissions**, choose your account, and allow the script to manage your Google Forms.
4. After it runs, open **Execution log**. It will show:
   - the **Edit URL** for editing the form;
   - the **Published URL** for sharing the form.

The script creates the form in your Google Drive. Running it again creates a second copy, so run it once unless you want duplicates.

## 4. Set the two selection limits

Google Apps Script cannot set the “select at most” limit. Do this manually:

1. Open the **Edit URL**.
2. For **Question 5** and **Question 8**, click the three-dot menu on the question.
3. Choose **Select at most** and set it to **3**.

## 5. Check the form settings

The script sets the title, description, confirmation message, progress bar, and anonymous settings. Check these in the **Settings** tab:

- Collect email addresses: **Off**
- Limit to 1 response: **Off** (or on, if you need one response per person)
- Progress bar: **On**
- Shuffle question order: **Off**
- Confirmation message: present

## 6. Optional changes

- Add the online link and return date to the form description if you are also distributing paper copies.
- Add your logo or choose a theme in the **Customize** tab.
- Question 10 asks for a short answer. Google Forms does not enforce the 500-character limit; the help text asks respondents to keep it short.
- The “Other” option is already enabled for Questions 2, 3, 5, and 8.

## 7. Test and distribute

1. Click **Preview** and complete the form once.
2. Open **Responses** and confirm the answer is recorded.
3. Share the **Published URL** through the Council, GMTMO, community groups, schools, workplaces, and social media.
4. Keep the form open for at least two weeks.
5. Export responses to Google Sheets from the **Responses** tab.

## Troubleshooting

- **Authorisation error:** make sure you are signed in to the account that should own the form, and allow the requested permissions.
- **“Limit to 1 response” error:** this setting may not be available for some personal accounts. The script ignores the error; leave the setting off.
- **Duplicate forms:** each run creates a new form. Delete extras from Google Drive.
- **Wrong language or text:** edit the form directly in Google Forms, or edit `google_form_builder.gs` and run it again in a new project.

## Files

- `google_form_builder.gs` — the Apps Script builder.
- `google_form_questions.md` — the question set and settings in plain Markdown.
- `traffic_survey_questionnaire.pdf` — printable paper version.
- `traffic_survey_questionnaire.txt` — plain-text version for messaging.
