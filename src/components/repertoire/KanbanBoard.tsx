import { useState } from 'react'
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd'
import { usePieceStore } from '../../stores/pieceStore'
import PieceCard from './PieceCard'
import PieceModal from './PieceModal'
import type { Piece } from '../../types'

export default function KanbanBoard() {
  const { pieces, columns, addPiece, updatePiece, deletePiece } = usePieceStore()
  const [editingPiece, setEditingPiece] = useState<Piece | undefined>()
  const [showAddModal, setShowAddModal] = useState(false)

  const sortedColumns = [...columns].sort((a, b) => a.order - b.order)

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return
    const { draggableId, destination } = result
    updatePiece(draggableId, { status: destination.droppableId })
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 rounded-xl text-white font-semibold text-sm"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          + Add Piece
        </button>
      </div>
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {sortedColumns.map(col => {
            const colPieces = pieces.filter(p => p.status === col.id)
            return (
              <div key={col.id} className="flex-shrink-0 w-64">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-sm uppercase tracking-wider" style={{ color: 'var(--text-2)' }}>
                    {col.label}
                    <span className="ml-2 font-normal" style={{ color: 'var(--text-3)' }}>({colPieces.length})</span>
                  </h3>
                </div>
                <Droppable droppableId={col.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className="min-h-32 rounded-xl p-2 transition-colors"
                      style={{ background: snapshot.isDraggingOver ? 'color-mix(in srgb, var(--accent) 10%, transparent)' : 'var(--surface-2)' }}
                    >
                      {colPieces.map((piece, index) => (
                        <Draggable key={piece.id} draggableId={piece.id} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="mb-2"
                            >
                              <PieceCard
                                piece={piece}
                                onEdit={() => setEditingPiece(piece)}
                                onDelete={() => { if (confirm(`Delete "${piece.title}"?`)) deletePiece(piece.id) }}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            )
          })}
        </div>
      </DragDropContext>
      {(showAddModal || editingPiece) && (
        <PieceModal
          piece={editingPiece}
          columns={sortedColumns}
          onSave={(data) => {
            if (editingPiece) updatePiece(editingPiece.id, data)
            else addPiece(data)
          }}
          onClose={() => { setEditingPiece(undefined); setShowAddModal(false) }}
        />
      )}
    </div>
  )
}
