import { Button } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends React.Component<React.PropsWithChildren<{}>, ErrorBoundaryState> {
    constructor(props: React.PropsWithChildren<{}>) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error) {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error(error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <ErrorFallback error={this.state.error} />
            );
        }
        return this.props.children;
    }
}

function ErrorFallback({ error }: { error: Error | null }) {
    const navigate = useNavigate();

    return (
        <div style={{ padding: 32, textAlign: 'center' }}>
            <h2>Something went wrong.</h2>
            <pre style={{ color: 'red' }}>{error?.message}</pre>
            <Button
                style={{
                    marginTop: 20,
                    padding: '10px 20px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: 4,
                    cursor: 'pointer'
                }}
                onClick={() => navigate('/')}
            >
                Go to Home
            </Button>
        </div>
    );
}
