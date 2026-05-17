import { NextRequest, NextResponse } from 'next/server';


const users = [
  { id: '123', name: 'John Doe', email: 'john@example.com', role: 'admin' },
  { id: '456', name: 'Jane Smith', email: 'jane@example.com', role: 'user' },
  { id: '789', name: 'Bob Johnson', email: 'bob@example.com', role: 'user' },
];

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = users.find(u => u.id === params.id);
  
  if (!user) {
    return NextResponse.json(
      { error: 'User not found', id: params.id },
      { status: 404 }
    );
  }
  
  return NextResponse.json({
    ...user,
    timestamp: new Date().toISOString(),
    method: 'GET'
  });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = users.find(u => u.id === params.id);
  
  if (!user) {
    return NextResponse.json(
      { error: 'User not found', id: params.id },
      { status: 404 }
    );
  }
  
  try {
    const body = await request.json();
    const updatedUser = { ...user, ...body, id: params.id };
    
    return NextResponse.json({
      ...updatedUser,
      timestamp: new Date().toISOString(),
      method: 'PUT',
      message: 'User updated successfully'
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid JSON data' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = users.find(u => u.id === params.id);
  
  if (!user) {
    return NextResponse.json(
      { error: 'User not found', id: params.id },
      { status: 404 }
    );
  }
  
  return NextResponse.json({
    message: 'User deleted successfully',
    deletedUser: user,
    timestamp: new Date().toISOString(),
    method: 'DELETE'
  });
}

