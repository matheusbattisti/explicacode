import { NextRequest, NextResponse } from 'next/server';

const MODEL = 'deepseek/deepseek-v4-flash';
const MAX_CODE_LENGTH = 4000;

export async function POST(req: NextRequest) {
  try {
    const { code, language } = await req.json();

    if (!code || typeof code !== 'string' || code.trim().length === 0) {
      return NextResponse.json({ error: 'Cole um trecho de código primeiro.' }, { status: 400 });
    }

    if (code.length > MAX_CODE_LENGTH) {
      return NextResponse.json({ error: `Código muito longo. Limite de ${MAX_CODE_LENGTH} caracteres.` }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: 'Chave da IA não configurada no servidor.' }, { status: 500 });
    }

    const lang = language || 'não informada';

    const prompt = `Você é um professor de programação. Explique o seguinte código em português, de forma simples e didática, como se estivesse ensinando um iniciante. Use analogias do dia a dia quando possível.

Linguagem: ${lang}

\`\`\`${language || ''}
${code}
\`\`\``;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'user', content: prompt }],
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      const text = await res.text();
      console.error('OpenRouter error:', res.status, text);
      return NextResponse.json({ error: 'Erro ao consultar a IA. Tente novamente.' }, { status: 502 });
    }

    const data = await res.json();
    const explanation = data.choices?.[0]?.message?.content ?? '';

    if (!explanation) {
      return NextResponse.json({ error: 'A IA não retornou uma explicação.' }, { status: 502 });
    }

    return NextResponse.json({ explanation });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('API explain error:', msg);
    return NextResponse.json({ error: 'Erro interno do servidor.' }, { status: 500 });
  }
}
