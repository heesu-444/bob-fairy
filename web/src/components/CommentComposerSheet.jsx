import { useEffect, useState } from 'react'
import BottomSheet from './BottomSheet'
import { commentTagOptions } from '../data/mockData'

function CommentComposerSheet({ open, restaurant, onClose, onSubmit }) {
  const [selectedTags, setSelectedTags] = useState([])
  const [text, setText] = useState('')

  useEffect(() => {
    if (!open) {
      setSelectedTags([])
      setText('')
    }
  }, [open])

  const toggleTag = (tag) => {
    setSelectedTags((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
    )
  }

  const handleSubmit = () => {
    if (!restaurant || (!text.trim() && selectedTags.length === 0)) {
      return
    }

    onSubmit({
      restaurantId: restaurant.id,
      text: text.trim(),
      tags: selectedTags,
    })
    onClose()
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={restaurant ? `${restaurant.name} 코멘트 남기기` : ''}
      className="composer-sheet"
      backdropClassName="composer-backdrop"
    >
      <p className="composer-copy">방문 인증 없이도 남길 수 있지만, 점심 선택에 도움 되는 정보 위주로 적어주세요.</p>

      <div className="composer-tag-grid">
        {commentTagOptions.map((tag) => (
          <button
            key={tag}
            className={`composer-tag ${selectedTags.includes(tag) ? 'composer-tag-on' : ''}`}
            onClick={() => toggleTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <textarea
        className="composer-textarea"
        placeholder="예: 12시 넘으면 조금 대기 있지만 회전이 빨라요"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <button className="sheet-confirm" onClick={handleSubmit}>
        익명 코멘트 등록
      </button>
    </BottomSheet>
  )
}

export default CommentComposerSheet
