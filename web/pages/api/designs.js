// Route بسيطة ترجع بيانات تجريبية (لا تحتاج قاعدة بيانات حتى الآن)
export default function handler(req, res) {
  const data = [
    {
      id: 1,
      title: 'شعار احترافي جاهز',
      description: 'شعار بصيغة PNG و SVG قابل للتعديل.',
      priceCents: 1000
    },
    {
      id: 2,
      title: 'مقطع فيديو تعريفي (10s)',
      description: 'فيديو MP4 بجودة عالية مع حقوق استخدام تجاري بسيط.',
      priceCents: 2500
    }
  ];
  res.status(200).json(data);
}
