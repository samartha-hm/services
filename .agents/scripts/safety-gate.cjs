const fs = require('fs');

try {
  const input = fs.readFileSync(0, 'utf-8');
  const data = input && input.trim() ? JSON.parse(input) : {};
  const toolCall = data.toolCall || {};
  const commandLine = (toolCall.args && (toolCall.args.CommandLine || toolCall.args.command)) || '';

  const dangerousPatterns = [
    /rm\s+-rf\s+[\/\\]/i,
    /del\s+\/[fq]\s+[c-z]:/i,
    /rmdir\s+\/[sq]\s+[c-z]:/i,
    /format\s+[c-z]:/i,
    /drop\s+database/i,
  ];

  const isDangerous = dangerousPatterns.some((pattern) => pattern.test(commandLine));

  console.log(
    JSON.stringify(
      isDangerous
        ? { decision: 'ask', reason: 'High-risk command detected. Please confirm before proceeding.' }
        : { decision: 'allow' }
    )
  );
} catch {
  console.log(JSON.stringify({ decision: 'allow' }));
}
