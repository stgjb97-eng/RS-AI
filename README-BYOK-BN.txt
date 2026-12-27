RS AI — BYOK (নিজের API Key ব্যবহার)

এই সংস্করণে প্রতিটি ব্যবহারকারী Settings থেকে নিজের Gemini বা OpenAI API Key যাচাই করে ব্যবহার করতে পারবেন। সার্ভারে সবার জন্য AI_API_KEY / OPENAI_API_KEY রাখা বাধ্যতামূলক নয়।

Render সেটআপ:
1. এই ZIP-এর ফাইলগুলো GitHub repository-তে আপলোড করুন (পুরোনো ফাইল replace করুন)।
2. Render-এ Web Service ব্যবহার করুন।
3. Build Command: npm install
4. Start Command: npm start
5. Environment-এ PORT Render নিজে দেয়; আলাদা API key env var প্রয়োজন নেই BYOK মোডে।
6. Deploy করুন।

ব্যবহার:
1. RS AI খুলুন → Settings → Gemini অথবা OpenAI নির্বাচন করুন।
2. ব্যবহারকারী নিজের API Key বসিয়ে Verify & Save চাপবেন।
3. তারপর Chat ব্যবহার করবেন। Key ব্রাউজারের sessionStorage-এ থাকে এবং প্রতিটি অনুরোধে HTTPS-এ সার্ভারে পাঠানো হয়; সার্ভার এটি সংরক্ষণ বা লগ করে না।

নোট:
- API Key ব্যক্তিগত। কারও সঙ্গে শেয়ার করবেন না।
- প্রত্যেক ব্যবহারকারীর API ব্যবহারের খরচ/কোটা তার নিজস্ব provider account-এর ওপর নির্ভর করবে।
- Gemini-এর জন্য gemini-2.5-flash মডেল ব্যবহৃত হয়; অ্যাকাউন্টে এই মডেলের অ্যাক্সেস ও কোটা থাকতে হবে।
- OpenAI-এর জন্য gpt-4o-mini ব্যবহৃত হয়; API billing/usage আলাদা করে সক্রিয় থাকতে হবে।
- API Key ব্রাউজারের sessionStorage-এ থাকে; browser tab/session শেষ হলে আবার দিতে হতে পারে।
