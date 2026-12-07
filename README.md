# حضور الخدام

واجهة ويب بسيطة لتسجيل حضور الخدام، متصلة بـ Firebase Authentication وCloud Firestore.

## إعداد Firebase لمرة واحدة

1. في Firebase Console لمشروع `unique-attendance`، فعّل Authentication باستخدام مزود **Email/Password**.
2. أنشئ قاعدة بيانات Cloud Firestore (Production mode أو Test mode) في المنطقة المناسبة.
3. من إعدادات Authentication، أضف نطاق الموقع المنشور إلى **Authorized domains** إذا لم يكن موجودًا.
4. انشر قواعد الأمان من جذر المستودع باستخدام Firebase CLI بعد تسجيل الدخول واختيار المشروع:

   ```sh
   firebase login
   firebase use --add
   firebase deploy --only firestore:rules
   ```

   اختر `unique-attendance` عند ربط المشروع.
5. افتح الموقع وأنشئ حسابًا بالبريد `andrewmaher434@gmail.com`؛ هذا البريد هو الأدمن الثابت في الواجهة والقواعد. أول تسجيل دخول للأدمن ينقل بيانات الحضور والأسماء القديمة من `localStorage` في هذا المتصفح إلى Firestore، إن وُجدت.
6. المستخدمون الآخرون ينشئون حسابًا ويسجلون الدخول مرة واحدة. بعد ذلك يظهرون في لوحة الأدمن، ويمكن منحهم أو سحب صلاحية إضافة الخدام. كل حساب مصرح له ينشئ أسماءً مشتركة؛ جميع المستخدمين المسجلين يمكنهم مشاهدة القائمة وتسجيل الحضور.

ملفات `firebaseConfig` في الواجهة تتضمن إعدادات عميل عامة وليست أسرارًا. الحماية تعتمد على قواعد Firestore وFirebase Authentication؛ لا تنشر القواعد قبل مراجعتها، ولا تترك قاعدة البيانات في Test mode.
