/** 从用户填的内容里取邀请码:朋友发来的往往是整条邀请链接。认不出链接就原样返回(转大写),对不对由接口判断 */
export function inviteFrom(input: string): string {
  const linked = /[?&]ref=([a-z0-9]{8})(?![a-z0-9])/i.exec(input)?.[1];
  return (linked ?? input.trim()).toUpperCase();
}
