/**
 * ==========================================================================
 *  طلباتي — الطلبات اللي اتبعتت من الجهاز ده
 * --------------------------------------------------------------------------
 *  بتتحفظ في المتصفح بس (مفيش حسابات). كفاية عشان الزبون يشوف طلباته
 *  القديمة ويطلب نفس الطلب تاني بضغطة.
 *  متابعة حالة الطلب لحظة بلحظة محتاجة مسار عام في الباكند — لسه.
 * ==========================================================================
 */

const KEY = 'bashandy.orders.v1'
const MAX = 20

export const readOrders = () => {
  try {
    const list = JSON.parse(window.localStorage.getItem(KEY) || '[]')
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

/** بيحفظ الطلب بعد ما السيرفر يقبله — نسخة من الأصناف وقت الطلب. */
export const saveOrder = (order, lines) => {
  const entry = {
    id: order.id ?? order.orderNumber,
    orderNumber: order.orderNumber,
    /* كود المتابعة السري — بيه نسأل السيرفر عن حالة الأوردر */
    trackingToken: order.trackingToken ?? null,
    createdAt: new Date().toISOString(),
    total: order.total,
    lines: lines.map((line) => ({
      itemId: line.itemId,
      name: line.item.name,
      quantity: line.quantity,
      choiceIds: line.choiceIds ?? {},
      choiceSummary: line.choiceSummary || '',
      note: line.note || '',
      lineTotal: line.lineTotal,
    })),
  }
  try {
    const next = [entry, ...readOrders()].slice(0, MAX)
    window.localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* المتصفح مانع التخزين — الطلب اتبعت عادي */
  }
  return entry
}
