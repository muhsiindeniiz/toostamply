import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

export function InstructionsAccordion() {
  return (
    <Accordion>
      <AccordionItem value="gmail">
        <AccordionTrigger>How to add to Gmail</AccordionTrigger>
        <AccordionContent>
          <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
            <li>Click the &quot;Copy for Gmail&quot; button above to copy your signature.</li>
            <li>Open Gmail and click the gear icon in the top right, then &quot;See all settings&quot;.</li>
            <li>Scroll down to the &quot;Signature&quot; section on the General tab.</li>
            <li>Click &quot;Create new&quot; and give your signature a name.</li>
            <li>Click inside the signature editor and press <strong>Ctrl+V</strong> (or <strong>Cmd+V</strong> on Mac) to paste.</li>
            <li>Scroll to the bottom and click &quot;Save Changes&quot;.</li>
          </ol>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="outlook">
        <AccordionTrigger>How to add to Outlook</AccordionTrigger>
        <AccordionContent>
          <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
            <li>Click the &quot;Copy for Outlook&quot; button above to copy your signature.</li>
            <li>In Outlook, go to <strong>Settings &rarr; Mail &rarr; Compose and reply</strong>.</li>
            <li>Under &quot;Email signature&quot;, click &quot;New signature&quot;.</li>
            <li>Give your signature a name, then paste with <strong>Ctrl+V</strong> (or <strong>Cmd+V</strong>).</li>
            <li>Set it as your default signature for new messages and/or replies.</li>
            <li>Click &quot;Save&quot;.</li>
          </ol>
          <p className="mt-3 text-xs text-muted-foreground">
            For Outlook desktop (Windows), go to <strong>File &rarr; Options &rarr; Mail &rarr; Signatures</strong>.
          </p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="apple-mail">
        <AccordionTrigger>How to add to Apple Mail</AccordionTrigger>
        <AccordionContent>
          <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
            <li>Click &quot;Copy HTML&quot; above to copy the raw HTML of your signature.</li>
            <li>Open Apple Mail, then go to <strong>Mail &rarr; Settings &rarr; Signatures</strong>.</li>
            <li>Click the <strong>+</strong> button to create a new signature and give it a name.</li>
            <li>Close Apple Mail completely.</li>
            <li>
              Open Finder and navigate to{' '}
              <code className="bg-muted px-1.5 py-0.5 rounded text-xs">
                ~/Library/Mail/V10/MailData/Signatures/
              </code>
            </li>
            <li>Find the most recently modified <code className="bg-muted px-1.5 py-0.5 rounded text-xs">.mailsignature</code> file and open it in a text editor.</li>
            <li>Replace everything below the headers (after the blank line) with your copied HTML.</li>
            <li>Save the file, then lock it (Get Info &rarr; check &quot;Locked&quot;) to prevent Apple Mail from overwriting it.</li>
            <li>Reopen Apple Mail and select your signature.</li>
          </ol>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
