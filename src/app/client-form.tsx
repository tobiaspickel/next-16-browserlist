"use client"

export const ClientFormThatBreaks = ({ action }: { action: (values: { msg: string }) => Promise<{ ok: boolean }> }) => {

  return <form onSubmit={async (e) => {
    e.preventDefault()
    if (typeof action === 'function') {
      const response = await action({ msg: 'hi' })
      console.info(response)
    }

  }}>

    <label>
      This client will break
      <input name="test" />
      <button>submit</button>
    </label>
  </form>
}

export const ClientFormThatWorks = ({ action }: { action: (values: FormData) => Promise<{ ok: boolean }> }) => {

  return <form onSubmit={async (e) => {
    e.preventDefault()
    if (typeof action === 'function') {
      const formData = new FormData()
      formData.append('msg', 'hi')
      const response = await action(formData)
      console.info(response)
    }

  }}>

    <label>
      this client will work
      <input name="test" />
      <button>submit</button>
    </label>
  </form>
}

