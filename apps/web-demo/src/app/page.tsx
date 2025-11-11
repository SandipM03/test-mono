'use client';

import { useState } from 'react';
// import { Button, Input, Checkbox, Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@test-erp/ui/web';

export default function Home() {
  const [inputValue, setInputValue] = useState('');
  const [checked, setChecked] = useState(false);
  const [selectValue, setSelectValue] = useState('');

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">UI Library Demo</h1>
        <p className="text-gray-600 mb-8">Web Components (Radix UI + Tailwind CSS)</p>

        <div className="space-y-12">
          {/* Buttons */}
          <section className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Buttons</h2>
            <div className="flex flex-wrap gap-4">
              <Button variant="default">Default Button</Button>
              <Button variant="outline">Outline Button</Button>
              <Button variant="ghost">Ghost Button</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="secondary">Secondary</Button>
            </div>
            <div className="flex flex-wrap gap-4 mt-4">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>
            <div className="mt-4">
              <Button disabled>Disabled Button</Button>
            </div>
          </section>

          {/* Inputs */}
          <section className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Input</h2>
            <div className="space-y-4 max-w-md">
              <Input
                placeholder="Enter your name"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <Input placeholder="Disabled input" disabled />
              <Input type="password" placeholder="Password" />
              <Input type="email" placeholder="Email" />
            </div>
            {inputValue && (
              <p className="mt-4 text-gray-600">You typed: {inputValue}</p>
            )}
          </section>

          {/* Checkbox */}
          <section className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Checkbox</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={checked}
                  onCheckedChange={setChecked}
                  id="terms"
                />
                <label
                  htmlFor="terms"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Accept terms and conditions
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox disabled id="disabled" />
                <label htmlFor="disabled" className="text-sm text-gray-500">
                  Disabled checkbox
                </label>
              </div>
              {checked && (
                <p className="text-green-600">Terms accepted!</p>
              )}
            </div>
          </section>

          {/* Select */}
          <section className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Select</h2>
            <div className="space-y-4 max-w-md">
              <Select value={selectValue} onValueChange={setSelectValue}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a fruit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="apple">Apple</SelectItem>
                  <SelectItem value="banana">Banana</SelectItem>
                  <SelectItem value="orange">Orange</SelectItem>
                  <SelectItem value="grape">Grape</SelectItem>
                  <SelectItem value="mango">Mango</SelectItem>
                </SelectContent>
              </Select>
              {selectValue && (
                <p className="text-gray-600">Selected: {selectValue}</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
