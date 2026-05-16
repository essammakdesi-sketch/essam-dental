import React from 'react';

import { ArrowRight, Sparkles, Shield, Clock, Smile } from 'lucide-react';

import { Link } from 'react-router-dom';



const VeneersArticle: React.FC = () => {

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 font-sans" dir="rtl">

      {/* Hero Section */}

      <div className="relative bg-gradient-to-r from-teal-600 to-blue-700 text-white py-20 px-4">

        <div className="max-w-4xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">

            <Sparkles className="w-4 h-4" />

            <span className="text-sm font-medium">مقال علمي | د. عصام مقدسي</span>

          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">

            الفينير: هل هو الطريق السريع إلى الابتسامة المثالية؟

          </h1>

          <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto">

            اكتشف كيف يمكن لقشور الأسنان الرقيقة أن تمنحك ابتسامة هوليود بدون ألم ومعالجات معقدة

          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8 text-sm text-blue-200">

            <span>📅 15 مايو 2026</span>

            <span>⏱️ 4 دقائق قراءة</span>

            <span>🦷 تخصص: التركيبات التجميلية</span>

          </div>

        </div>

      </div>



      {/* Main Content */}

      <div className="max-w-4xl mx-auto px-4 py-12">

        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10">

          {/* مقدمة جذابة */}

          <div className="prose prose-lg prose-blue max-w-none" dir="rtl">

            <p className="text-gray-700 leading-relaxed text-lg">

              هل حلمت يومًا بابتسامة مشرقة كأفلام هوليود؟ ابتسامة تمنحك الثقة في المناسبات والاجتماعات وحتى في الصور الشخصية؟

              كثيرون يعتقدون أن الحصول على ابتسامة مثالية يتطلب سنوات من تقويم الأسنان أو إجراءات جراحية معقدة.

              لكن الحقيقة أن <strong className="text-teal-700">الفينير (القشور الخزفية)</strong> قد يكون الحل السحري الذي تبحث عنه.

            </p>



            <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4 border-r-4 border-teal-500 pr-4">

              ما هو الفينير بالضبط؟

            </h2>

            <p className="text-gray-700 leading-relaxed">

              الفينير هي قشور رقيقة جداً (بسمك 0.3 إلى 0.5 ملم) تُصنع من مادة الخزف (البورسلين) أو الراتنج المركب.

              تُلصق هذه القشور على السطح الأمامي للأسنان لتغيير شكلها ولونها وحجمها. إنها تشبه إلى حد كبير "عدسات لاصقة" للأسنان،

              لكنها أقوى وأكثر متانة وجمالياً.

            </p>



            <div className="bg-gradient-to-l from-teal-50 to-blue-50 p-6 rounded-xl my-8 border border-teal-100">

              <h3 className="font-bold text-teal-800 flex items-center gap-2"><Smile className="w-5 h-5" /> هل الفينير مناسب لك؟</h3>

              <p className="text-gray-700 mt-2">يُستخدم الفينير عادة لعلاج:</p>

              <ul className="list-disc list-inside mr-4 text-gray-700 space-y-1 mt-2">

                <li>الأسنان المكسورة أو المتشققة</li>

                <li>تباعد أو فراغات بين الأسنان</li>

                <li>الأسنان المصبوغة التي لا تستجيب للتبييض</li>

                <li>الأسنان غير المنتظمة أو صغيرة الحجم</li>

              </ul>

            </div>



            <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4 border-r-4 border-teal-500 pr-4">

              مميزات الفينير التي تجعله الخيار الأول

            </h2>

            <div className="grid md:grid-cols-3 gap-6 my-6">

              <div className="bg-white rounded-lg p-4 text-center shadow-md border border-gray-100">

                <Shield className="w-10 h-10 text-teal-600 mx-auto mb-2" />

                <h4 className="font-bold">طبيعي جداً</h4>

                <p className="text-sm text-gray-600">يعكس الضوء مثل الأسنان الطبيعية</p>

              </div>

              <div className="bg-white rounded-lg p-4 text-center shadow-md border border-gray-100">

                <Clock className="w-10 h-10 text-teal-600 mx-auto mb-2" />

                <h4 className="font-bold">مقاوم للبقع</h4>

                <p className="text-sm text-gray-600">لا يتغير لونه مع القهوة أو التدخين</p>

              </div>

              <div className="bg-white rounded-lg p-4 text-center shadow-md border border-gray-100">

                <Smile className="w-10 h-10 text-teal-600 mx-auto mb-2" />

                <h4 className="font-bold">حل سريع</h4>

                <p className="text-sm text-gray-600">في زيارتين فقط تحصل على ابتسامتك الجديدة</p>

              </div>

            </div>



            <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4 border-r-4 border-teal-500 pr-4">

              خطوات تركيب الفينير: بسيطة وغير مؤلمة

            </h2>

            <ol className="space-y-4 text-gray-700 list-decimal list-inside mr-4">

              <li><strong>الاستشارة والتخطيط الرقمي</strong> – نناقش شكل ابتسامتك المرغوبة ونأخذ مقاسات وفحص رقمي.</li>

              <li><strong>تحضير السن البسيط</strong> – إزالة طبقة رقيقة جداً من مينا السن (عادة أقل من 0.5 ملم).</li>

              <li><strong>أخذ الطبعات وتركيب قشور مؤقتة</strong> – نرسل التفاصيل للمعمل لصنع الفينير النهائي.</li>

              <li><strong>التجربة والتركيب النهائي</strong> – نثبت الفينير بمادة لاصقة قوية ونتأكد من مطابقته للون والمظهر.</li>

            </ol>

            <p className="text-gray-700 mt-4">⚠️ ملاحظة: قد تشعر بحساسية بسيطة لمدة يومين بعد التحضير، لكنها تزول بسرعة. معظم المرضى يصفون التجربة بأنها "أقل من توقعهم بكثير" من حيث الألم.</p>



            <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4 border-r-4 border-teal-500 pr-4">

              كم تدوم نتيجة الفينير؟

            </h2>

            <p className="text-gray-700 leading-relaxed">

              مع العناية الجيدة (تفريش يومي، استخدام خيط الأسنان، وزيارة طبيب الأسنان نصف سنوياً)، يمكن أن يدوم الفينير من <strong>10 إلى 15 سنة</strong> أو أكثر.

              وهو مقاوم جداً للكسر والتصبغات. فقط تجنب قضم الأشياء الصلبة جداً (مثل الثلج أو الأغطية) لحمايته.

            </p>



            <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4 border-r-4 border-teal-500 pr-4">

              وهل من بدائل للفينير؟

            </h2>

            <p className="text-gray-700 leading-relaxed">

              نعم، هناك خيارات أخرى مثل: تبييض الأسنان (للتغيرات البسيطة في اللون)، حشوات التجميل المركبة (أقل تكلفة ولكن أقل متانة)،

              أو التيجان الخزفية (لحالات الهلاك الواسع). لكن الفينير يعتبر الوسط الذهبي بين الجمال والمتانة والحفاظ على أنسجة السن الطبيعية.

            </p>



            <div className="bg-blue-50 p-6 rounded-xl my-8 border border-blue-200">

              <h3 className="font-bold text-blue-800 flex items-center gap-2">💡 نصيحة من الدكتور عصام مقدسي</h3>

              <p className="text-gray-700 mt-2">

                "الفينير ليس مجرد إجراء تجميلي، بل هو استثمار في ثقتك بنفسك. الأهم من ذلك كله هو اختيار طبيب أسنان ذي خبرة في التصميم الابتسامي

                لتجنب النتائج غير الطبيعية. في عيادتي، نستخدم تقنيات التصميم الرقمي للابتسامة (DSD) لنرى معاً النتيجة المتوقعة قبل البدء."

              </p>

            </div>



            <div className="text-center pt-8 border-t border-gray-200">

              <Link

                to="/ar"

                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-xl transition"

              >

                العودة إلى الصفحة الرئيسية <ArrowRight className="w-4 h-4" />

              </Link>

            </div>

          </div>

        </div>

      </div>



      {/* تذييل بسيط */}

      <footer className="bg-gray-900 text-white text-center py-6 mt-12 text-sm">

        <p>© 2026 د. عصام مقدسي - جميع المقالات لأغراض تعليمية توعوية</p>

        <p className="text-gray-400 text-xs mt-1">هذا المحتوى لا يغني عن استشارة الطبيب المختص</p>

      </footer>

    </div>

  );

};



export default VeneersArticle;