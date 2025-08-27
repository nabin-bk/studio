'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateIntroAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useEffect, useRef, useState } from 'react';

const initialState = {
  message: '',
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Generating...' : 'Generate Introduction'}
    </Button>
  );
}

export function AiIntroGenerator() {
  const [state, formAction] = useFormState(generateIntroAction, initialState);
  const [displayedMessage, setDisplayedMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      setDisplayedMessage(state.message);
      formRef.current?.reset();
    }
  }, [state.message]);
  
  useEffect(() => {
    // Clear message when there are new errors
    if(state.errors && (state.errors.topic || state.errors.tone || state.errors._form)) {
        setDisplayedMessage('');
    }
  }, [state.errors])


  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader>
        <CardTitle>AI Introduction Generator</CardTitle>
        <CardDescription>Get a personalized message. Just enter a name or company and choose a tone.</CardDescription>
      </CardHeader>
      <form action={formAction} ref={formRef}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="topic">Name or Company</Label>
            <Input id="topic" name="topic" placeholder="e.g., Google, Jane Doe" />
            {state?.errors?.topic && <p className="text-sm text-destructive">{state.errors.topic[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label>Tone</Label>
            <RadioGroup name="tone" className="flex gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="friendly" id="friendly" />
                <Label htmlFor="friendly">Friendly</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="professional" id="professional" />
                <Label htmlFor="professional">Professional</Label>
              </div>
            </RadioGroup>
            {state?.errors?.tone && <p className="text-sm text-destructive">{state.errors.tone[0]}</p>}
          </div>
          {displayedMessage && (
            <div className="mt-4 p-3 bg-muted/50 rounded-md border">
              <p className="text-sm text-foreground">{displayedMessage}</p>
            </div>
          )}
          {state?.errors?._form && <p className="text-sm text-destructive">{state.errors._form[0]}</p>}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
