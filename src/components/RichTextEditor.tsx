import React, { useRef, useCallback, useEffect } from 'react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  AlignLeft, 
  AlignCenter, 
  AlignRight,
  Copy,
  Clipboard,
  RotateCcw,
  Type
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  id?: string;
}

export function RichTextEditor({ 
  value, 
  onChange, 
  placeholder = "Enter details here...", 
  className = "",
  id 
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);

  // Update editor content when value prop changes
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  const handleInput = useCallback(() => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  }, [onChange]);

  const execCommand = useCallback((command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    handleInput();
  }, [handleInput]);

  const insertText = useCallback((text: string) => {
    if (editorRef.current) {
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        range.deleteContents();
        range.insertNode(document.createTextNode(text));
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
      } else {
        editorRef.current.innerHTML += text;
      }
      handleInput();
    }
  }, [handleInput]);

  const handleCopy = useCallback(async () => {
    if (editorRef.current) {
      const selection = window.getSelection();
      if (selection && selection.toString()) {
        try {
          await navigator.clipboard.writeText(selection.toString());
        } catch (err) {
          console.error('Failed to copy text: ', err);
        }
      }
    }
  }, []);

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      insertText(text);
    } catch (err) {
      console.error('Failed to paste text: ', err);
    }
  }, [insertText]);

  const clearFormatting = useCallback(() => {
    if (editorRef.current) {
      const selection = window.getSelection();
      if (selection && selection.toString()) {
        execCommand('removeFormat');
      }
    }
  }, [execCommand]);

  const clearAll = useCallback(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = '';
      onChange('');
      editorRef.current.focus();
    }
  }, [onChange]);

  const insertTemplate = useCallback(() => {
    const template = `
<div><strong>Flight Booking Details:</strong></div>
<div>• Airline: </div>
<div>• Flight Number: </div>
<div>• Departure: </div>
<div>• Arrival: </div>
<div>• Seat Preference: </div>
<div>• Special Requests: </div>
<div><br></div>
<div><strong>Additional Notes:</strong></div>
<div>• </div>
    `.trim();
    
    if (editorRef.current) {
      editorRef.current.innerHTML = template;
      onChange(template);
      editorRef.current.focus();
    }
  }, [onChange]);

  return (
    <div className={`border border-border rounded-lg overflow-hidden bg-background ${className}`}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 border-b border-border bg-muted/30">
        {/* Text Formatting */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand('bold')}
          className="h-8 w-8 p-0"
          title="Bold"
        >
          <Bold className="h-4 w-4" />
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand('italic')}
          className="h-8 w-8 p-0"
          title="Italic"
        >
          <Italic className="h-4 w-4" />
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand('underline')}
          className="h-8 w-8 p-0"
          title="Underline"
        >
          <Underline className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-6" />

        {/* Lists */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand('insertUnorderedList')}
          className="h-8 w-8 p-0"
          title="Bullet List"
        >
          <List className="h-4 w-4" />
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand('insertOrderedList')}
          className="h-8 w-8 p-0"
          title="Numbered List"
        >
          <ListOrdered className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-6" />

        {/* Alignment */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand('justifyLeft')}
          className="h-8 w-8 p-0"
          title="Align Left"
        >
          <AlignLeft className="h-4 w-4" />
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand('justifyCenter')}
          className="h-8 w-8 p-0"
          title="Align Center"
        >
          <AlignCenter className="h-4 w-4" />
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand('justifyRight')}
          className="h-8 w-8 p-0"
          title="Align Right"
        >
          <AlignRight className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-6" />

        {/* Utility Actions */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-8 w-8 p-0"
          title="Copy Selected"
        >
          <Copy className="h-4 w-4" />
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={handlePaste}
          className="h-8 w-8 p-0"
          title="Paste"
        >
          <Clipboard className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={clearFormatting}
          className="h-8 w-8 p-0"
          title="Clear Formatting"
        >
          <Type className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-6" />

        {/* Template & Clear */}
        <Button
          variant="ghost"
          size="sm"
          onClick={insertTemplate}
          className="h-8 px-3 text-xs"
          title="Insert Flight Template"
        >
          Template
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={clearAll}
          className="h-8 w-8 p-0"
          title="Clear All"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      {/* Editor Area */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        className="min-h-[120px] p-4 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-sm editor-content"
        style={{ 
          whiteSpace: 'pre-wrap'
        }}
        suppressContentEditableWarning={true}
        id={id}
        data-placeholder={placeholder}
      />

      <style dangerouslySetInnerHTML={{
        __html: `
          .editor-content:empty:before {
            content: attr(data-placeholder);
            color: #9ca3af;
            pointer-events: none;
            font-style: italic;
          }
        `
      }} />
    </div>
  );
}