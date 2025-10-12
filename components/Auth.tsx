import React, { useState } from 'react';

const ShoppingBagIcon: React.FC<{className: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

interface AuthProps {
    onAuthSuccess: () => void;
}

type AuthStep = 'form' | 'confirmation';

export const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [authStep, setAuthStep] = useState<AuthStep>('form');
    const [userEmail, setUserEmail] = useState('');

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isLogin) {
            // Simulate successful login
            onAuthSuccess();
        } else {
            // Proceed to email confirmation step
            const form = e.target as HTMLFormElement;
            const emailInput = form.elements.namedItem('email') as HTMLInputElement;
            setUserEmail(emailInput.value);
            setAuthStep('confirmation');
        }
    }

    const handleConfirmationSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate successful code confirmation
        onAuthSuccess();
    }

    const renderForm = () => (
         <form onSubmit={handleFormSubmit}>
            <div className="space-y-4">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-pink-900 mb-1">E-mail</label>
                    <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        required
                        placeholder="voce@email.com"
                        className="w-full bg-white text-gray-800 placeholder-pink-300 p-3 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-200"
                    />
                </div>
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-pink-900 mb-1">Senha</label>
                    <input 
                        type="password" 
                        id="password" 
                        name="password" 
                        required
                        minLength={6}
                        placeholder="••••••••"
                        className="w-full bg-white text-gray-800 placeholder-pink-300 p-3 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-200"
                    />
                </div>
                {!isLogin && (
                     <div>
                        <label htmlFor="confirm-password" className="block text-sm font-medium text-pink-900 mb-1">Confirmar Senha</label>
                        <input 
                            type="password" 
                            id="confirm-password" 
                            name="confirm-password" 
                            required
                            minLength={6}
                            placeholder="••••••••"
                            className="w-full bg-white text-gray-800 placeholder-pink-300 p-3 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-200"
                        />
                    </div>
                )}
            </div>

            <button 
                type="submit"
                className="w-full mt-8 bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-400 transform hover:scale-105"
            >
                {isLogin ? 'Entrar' : 'Criar Conta'}
            </button>
        </form>
    );

    const renderConfirmation = () => (
        <div>
            <div className="text-center mb-6">
                <h2 className="text-xl font-bold text-pink-900">Verifique seu E-mail</h2>
                <p className="text-gray-600 mt-2">
                    Enviamos um código de confirmação para <span className="font-semibold text-pink-600">{userEmail}</span>. Por favor, insira-o abaixo.
                </p>
            </div>
            <form onSubmit={handleConfirmationSubmit}>
                 <div>
                    <label htmlFor="code" className="block text-sm font-medium text-pink-900 mb-1">Código de Confirmação</label>
                    <input 
                        type="text" 
                        id="code" 
                        name="code" 
                        required
                        maxLength={6}
                        placeholder="------"
                        className="w-full bg-white text-gray-800 placeholder-pink-300 p-3 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-200 text-center tracking-[0.5em]"
                    />
                </div>
                 <button 
                    type="submit"
                    className="w-full mt-8 bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-400 transform hover:scale-105"
                >
                    Confirmar Código
                </button>
                <button
                  type="button"
                  onClick={() => setAuthStep('form')}
                  className="w-full mt-3 text-sm text-pink-600 hover:underline"
                >
                    Voltar
                </button>
            </form>
        </div>
    );

    return (
        <div className="bg-pink-100 min-h-screen flex items-center justify-center p-4 font-sans">
            <div className="w-full max-w-md bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-pink-200">
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-3 mb-2">
                      <ShoppingBagIcon className="h-10 w-10 text-pink-500" />
                      <h1 className="text-3xl font-bold tracking-tight text-pink-900">Assistente de Compras</h1>
                    </div>
                    <p className="text-gray-600">Seu parceiro de compras com IA.</p>
                </div>

                {authStep === 'form' && (
                  <>
                    <div className="mb-6">
                        <div className="flex border-b border-pink-200">
                            <button 
                                onClick={() => setIsLogin(true)}
                                className={`flex-1 py-2 text-center font-semibold transition-all duration-300 ${isLogin ? 'text-pink-600 border-b-2 border-pink-600' : 'text-gray-500 hover:text-pink-500'}`}
                            >
                                Entrar
                            </button>
                            <button 
                                onClick={() => setIsLogin(false)}
                                className={`flex-1 py-2 text-center font-semibold transition-all duration-300 ${!isLogin ? 'text-pink-600 border-b-2 border-pink-600' : 'text-gray-500 hover:text-pink-500'}`}
                            >
                                Cadastrar
                            </button>
                        </div>
                    </div>
                    {renderForm()}
                  </>
                )}
                
                {authStep === 'confirmation' && renderConfirmation()}

            </div>
        </div>
    );
};
